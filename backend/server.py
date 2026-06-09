from fastapi import FastAPI, APIRouter, HTTPException, Header, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Admin token (placeholder; can be replaced via env)
ADMIN_TOKEN = os.environ.get('ADMIN_TOKEN', 'evara-admin-2026')

app = FastAPI(title="EVARA Healthcare Consultancy API")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class ConsultationCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=5, max_length=30)
    organization: Optional[str] = Field(default="", max_length=200)
    role: Optional[str] = Field(default="", max_length=120)
    service_interest: str = Field(default="General Consulting", max_length=120)
    preferred_date: str  # ISO date YYYY-MM-DD
    preferred_time: str  # e.g. "10:00 AM"
    message: Optional[str] = Field(default="", max_length=2000)


class Consultation(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    full_name: str
    email: str
    phone: str
    organization: str = ""
    role: str = ""
    service_interest: str = "General Consulting"
    preferred_date: str
    preferred_time: str
    message: str = ""
    status: str = "new"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class ContactCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    subject: Optional[str] = Field(default="", max_length=200)
    message: str = Field(min_length=2, max_length=2000)


class Contact(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: str = ""
    message: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class AdminLogin(BaseModel):
    token: str


# ---------- Auth ----------
def require_admin(x_admin_token: Optional[str] = Header(default=None)):
    if not x_admin_token or x_admin_token != ADMIN_TOKEN:
        raise HTTPException(status_code=401, detail="Unauthorized")
    return True


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "EVARA Healthcare API", "status": "ok"}


@api_router.get("/health")
async def health():
    return {"status": "healthy", "timestamp": datetime.now(timezone.utc).isoformat()}


@api_router.post("/consultations", response_model=Consultation)
async def create_consultation(payload: ConsultationCreate):
    obj = Consultation(**payload.model_dump())
    await db.consultations.insert_one(obj.model_dump())
    return obj


@api_router.get("/consultations", response_model=List[Consultation])
async def list_consultations(_: bool = Depends(require_admin)):
    docs = await db.consultations.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return [Consultation(**d) for d in docs]


@api_router.patch("/consultations/{cid}")
async def update_consultation_status(cid: str, status: str, _: bool = Depends(require_admin)):
    if status not in {"new", "contacted", "scheduled", "completed", "archived"}:
        raise HTTPException(status_code=400, detail="Invalid status")
    res = await db.consultations.update_one({"id": cid}, {"$set": {"status": status}})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Not found")
    return {"ok": True}


@api_router.post("/contacts", response_model=Contact)
async def create_contact(payload: ContactCreate):
    obj = Contact(**payload.model_dump())
    await db.contacts.insert_one(obj.model_dump())
    return obj


@api_router.get("/contacts", response_model=List[Contact])
async def list_contacts(_: bool = Depends(require_admin)):
    docs = await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return [Contact(**d) for d in docs]


@api_router.post("/admin/login")
async def admin_login(payload: AdminLogin):
    if payload.token != ADMIN_TOKEN:
        raise HTTPException(status_code=401, detail="Invalid token")
    return {"ok": True, "token": payload.token}


@api_router.get("/admin/stats")
async def admin_stats(_: bool = Depends(require_admin)):
    cons = await db.consultations.count_documents({})
    new_cons = await db.consultations.count_documents({"status": "new"})
    contacts = await db.contacts.count_documents({})
    return {"consultations": cons, "new_consultations": new_cons, "contacts": contacts}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
