from fastapi import FastAPI, APIRouter, HTTPException, Header, Depends, BackgroundTasks
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import httpx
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

# Resend (transactional email) — real Resend API via httpx
RESEND_API_URL = "https://api.resend.com/emails"
RESEND_API_KEY = os.environ.get('RESEND_API_KEY')
RESEND_FROM = os.environ.get('RESEND_FROM', 'EVARA <no-reply@evara.solutions>')
ADMIN_EMAIL = os.environ.get('EVARA_ADMIN_EMAIL')

logger = logging.getLogger(__name__)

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


# ---------- Email helper (Resend) ----------
async def _send_email(to: str, subject: str, html: str, reply_to: Optional[str] = None) -> None:
    """Send a single email via Resend. Never raises to the caller."""
    if not RESEND_API_KEY:
        logger.warning("RESEND_API_KEY missing — skipping email to %s", to)
        return
    payload = {
        "from": RESEND_FROM,
        "to": [to],
        "subject": subject,
        "html": html,
    }
    if reply_to:
        payload["reply_to"] = reply_to
    try:
        async with httpx.AsyncClient(timeout=15) as hc:
            resp = await hc.post(
                RESEND_API_URL,
                headers={
                    "Authorization": f"Bearer {RESEND_API_KEY}",
                    "Content-Type": "application/json",
                },
                json=payload,
            )
        resp.raise_for_status()
        logger.info("Resend email sent to %s (id=%s)", to, resp.json().get("id"))
    except httpx.HTTPStatusError as e:
        logger.error("Resend email failed [%s]: %s", e.response.status_code, e.response.text)
    except Exception as e:
        logger.error("Resend email error: %s", e)


def _consultation_admin_html(c: "Consultation") -> str:
    return f"""
    <div style="font-family:Arial,sans-serif;color:#1B2320;line-height:1.55;max-width:640px">
      <h2 style="color:#17694A;margin:0 0 12px">New consultation request</h2>
      <p style="margin:0 0 20px;color:#556964">A new consultation has been booked on the EVARA site.</p>
      <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
        <tr><td style="color:#556964">Name</td><td><b>{c.full_name}</b></td></tr>
        <tr><td style="color:#556964">Email</td><td>{c.email}</td></tr>
        <tr><td style="color:#556964">Phone</td><td>{c.phone}</td></tr>
        <tr><td style="color:#556964">Organization</td><td>{c.organization or '-'}</td></tr>
        <tr><td style="color:#556964">Role</td><td>{c.role or '-'}</td></tr>
        <tr><td style="color:#556964">Service interest</td><td>{c.service_interest}</td></tr>
        <tr><td style="color:#556964">Preferred date</td><td>{c.preferred_date}</td></tr>
        <tr><td style="color:#556964">Preferred time</td><td>{c.preferred_time}</td></tr>
      </table>
      <p style="margin:18px 0 6px;color:#556964">Message</p>
      <div style="padding:12px;background:#F1F7F3;border-radius:8px;font-size:14px">{c.message or '(none)'}</div>
      <p style="margin-top:22px;font-size:12px;color:#7C948A">Reference · {c.id}</p>
    </div>
    """


def _contact_admin_html(c: "Contact") -> str:
    return f"""
    <div style="font-family:Arial,sans-serif;color:#1B2320;line-height:1.55;max-width:640px">
      <h2 style="color:#17694A;margin:0 0 12px">New contact enquiry</h2>
      <p style="margin:0 0 20px;color:#556964">A new contact form has been submitted on the EVARA site.</p>
      <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
        <tr><td style="color:#556964">Name</td><td><b>{c.name}</b></td></tr>
        <tr><td style="color:#556964">Email</td><td>{c.email}</td></tr>
        <tr><td style="color:#556964">Subject</td><td>{c.subject or '-'}</td></tr>
      </table>
      <p style="margin:18px 0 6px;color:#556964">Message</p>
      <div style="padding:12px;background:#F1F7F3;border-radius:8px;font-size:14px">{c.message or '(none)'}</div>
      <p style="margin-top:22px;font-size:12px;color:#7C948A">Reference · {c.id}</p>
    </div>
    """


def _confirmation_html(name: str, kind: str) -> str:
    return f"""
    <div style="font-family:Arial,sans-serif;color:#1B2320;line-height:1.6;max-width:600px">
      <h2 style="color:#17694A;margin:0 0 14px">Thank you, {name}.</h2>
      <p style="margin:0 0 14px">We&rsquo;ve received your {kind} and a senior member of the EVARA team will get back to you shortly.</p>
      <p style="margin:0 0 14px">In the meantime, if anything is urgent, you can reply directly to this email.</p>
      <p style="margin:22px 0 4px;color:#556964;font-size:13px">EVARA Healthcare Consultancy</p>
      <p style="margin:0;color:#7C948A;font-size:12px">Ever Growing Excellence.</p>
    </div>
    """


@api_router.post("/consultations", response_model=Consultation)
async def create_consultation(payload: ConsultationCreate, background_tasks: BackgroundTasks):
    obj = Consultation(**payload.model_dump())
    await db.consultations.insert_one(obj.model_dump())
    if ADMIN_EMAIL:
        background_tasks.add_task(
            _send_email,
            ADMIN_EMAIL,
            f"New consultation · {obj.full_name}",
            _consultation_admin_html(obj),
            obj.email,
        )
    background_tasks.add_task(
        _send_email,
        obj.email,
        "We&rsquo;ve received your consultation request",
        _confirmation_html(obj.full_name, "consultation request"),
    )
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
async def create_contact(payload: ContactCreate, background_tasks: BackgroundTasks):
    obj = Contact(**payload.model_dump())
    await db.contacts.insert_one(obj.model_dump())
    if ADMIN_EMAIL:
        background_tasks.add_task(
            _send_email,
            ADMIN_EMAIL,
            f"New contact enquiry · {obj.name}",
            _contact_admin_html(obj),
            obj.email,
        )
    background_tasks.add_task(
        _send_email,
        obj.email,
        "We&rsquo;ve received your enquiry",
        _confirmation_html(obj.name, "enquiry"),
    )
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
