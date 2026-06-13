"""EVARA Healthcare Consultancy backend API tests.

Covers: health, consultations (create/list/patch), contacts (create/list),
admin auth (login + protected routes), and admin stats.
"""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL")
if not BASE_URL:
    # fallback: read from frontend .env
    from pathlib import Path
    env_path = Path("/app/frontend/.env")
    if env_path.exists():
        for line in env_path.read_text().splitlines():
            if line.startswith("REACT_APP_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().strip('"')
                break

BASE_URL = (BASE_URL or "").rstrip("/")
ADMIN_TOKEN = "evara-admin-2026"


@pytest.fixture(scope="session")
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def admin(api):
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json", "X-Admin-Token": ADMIN_TOKEN})
    return s


# ----- Health -----
class TestHealth:
    def test_health(self, api):
        r = api.get(f"{BASE_URL}/api/health", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data["status"] == "healthy"

    def test_root(self, api):
        r = api.get(f"{BASE_URL}/api/", timeout=15)
        assert r.status_code == 200
        assert r.json().get("status") == "ok"


# ----- Consultations -----
class TestConsultations:
    created_id = None

    def test_create_consultation_valid(self, api):
        payload = {
            "full_name": "TEST_Anita Sharma",
            "email": "test_anita@example.com",
            "phone": "+91 9999900000",
            "organization": "TEST Hospital",
            "role": "COO",
            "service_interest": "Healthcare Consulting",
            "preferred_date": "2026-03-15",
            "preferred_time": "10:00 AM",
            "message": "TEST request - please ignore",
        }
        r = api.post(f"{BASE_URL}/api/consultations", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert data["status"] == "new"
        assert data["full_name"] == payload["full_name"]
        assert data["email"] == payload["email"]
        assert data["preferred_date"] == payload["preferred_date"]
        assert data["preferred_time"] == payload["preferred_time"]
        assert "created_at" in data
        TestConsultations.created_id = data["id"]

    def test_create_consultation_new_service_interest(self, api):
        # Iteration 2 regression: new SERVICE_OPTIONS values from frontend
        payload = {
            "full_name": "TEST_New Service Value",
            "email": "test_new_svc@example.com",
            "phone": "+91 9999900001",
            "service_interest": "Healthcare Transformation & Operational Excellence",
            "preferred_date": "2026-04-01",
            "preferred_time": "11:30 AM",
            "message": "TEST new service interest value",
        }
        r = api.post(f"{BASE_URL}/api/consultations", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["service_interest"] == "Healthcare Transformation & Operational Excellence"
        assert data["status"] == "new"

    def test_create_consultation_invalid_email(self, api):
        payload = {
            "full_name": "TEST Bad Email",
            "email": "not-an-email",
            "phone": "+91 9999900000",
            "preferred_date": "2026-03-15",
            "preferred_time": "10:00 AM",
        }
        r = api.post(f"{BASE_URL}/api/consultations", json=payload, timeout=15)
        assert r.status_code == 422

    def test_create_consultation_missing_required(self, api):
        # missing preferred_date and preferred_time
        payload = {
            "full_name": "TEST Missing",
            "email": "test_missing@example.com",
            "phone": "+91 9999900000",
        }
        r = api.post(f"{BASE_URL}/api/consultations", json=payload, timeout=15)
        assert r.status_code == 422

    def test_list_consultations_requires_admin(self, api):
        r = api.get(f"{BASE_URL}/api/consultations", timeout=15)
        assert r.status_code == 401

    def test_list_consultations_with_admin(self, admin):
        r = admin.get(f"{BASE_URL}/api/consultations", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        # The just-created consultation should be present
        ids = [c.get("id") for c in data]
        assert TestConsultations.created_id in ids
        # Verify no mongo _id leaks
        for c in data:
            assert "_id" not in c

    def test_patch_consultation_status_valid(self, admin):
        cid = TestConsultations.created_id
        assert cid, "create test must run first"
        r = admin.patch(
            f"{BASE_URL}/api/consultations/{cid}",
            params={"status": "contacted"},
            timeout=15,
        )
        assert r.status_code == 200
        assert r.json().get("ok") is True

        # Verify persistence via GET list
        r2 = admin.get(f"{BASE_URL}/api/consultations", timeout=15)
        assert r2.status_code == 200
        match = [c for c in r2.json() if c["id"] == cid]
        assert len(match) == 1
        assert match[0]["status"] == "contacted"

    def test_patch_consultation_invalid_status(self, admin):
        cid = TestConsultations.created_id
        r = admin.patch(
            f"{BASE_URL}/api/consultations/{cid}",
            params={"status": "bogus_status"},
            timeout=15,
        )
        assert r.status_code == 400

    def test_patch_consultation_requires_admin(self, api):
        cid = TestConsultations.created_id
        r = api.patch(
            f"{BASE_URL}/api/consultations/{cid}",
            params={"status": "contacted"},
            timeout=15,
        )
        assert r.status_code == 401

    def test_patch_consultation_not_found(self, admin):
        r = admin.patch(
            f"{BASE_URL}/api/consultations/non-existent-id-zzz",
            params={"status": "contacted"},
            timeout=15,
        )
        assert r.status_code == 404


# ----- Contacts -----
class TestContacts:
    created_id = None

    def test_create_contact_valid(self, api):
        payload = {
            "name": "TEST_Contact User",
            "email": "test_contact@example.com",
            "subject": "TEST subject",
            "message": "This is a test contact message.",
        }
        r = api.post(f"{BASE_URL}/api/contacts", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data and len(data["id"]) > 0
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["message"] == payload["message"]
        TestContacts.created_id = data["id"]

    def test_create_contact_invalid_email(self, api):
        payload = {
            "name": "TEST_Bad",
            "email": "bad-email",
            "message": "hello",
        }
        r = api.post(f"{BASE_URL}/api/contacts", json=payload, timeout=15)
        assert r.status_code == 422

    def test_create_contact_missing_message(self, api):
        payload = {"name": "TEST_NoMsg", "email": "test@example.com"}
        r = api.post(f"{BASE_URL}/api/contacts", json=payload, timeout=15)
        assert r.status_code == 422

    def test_list_contacts_requires_admin(self, api):
        r = api.get(f"{BASE_URL}/api/contacts", timeout=15)
        assert r.status_code == 401

    def test_list_contacts_with_admin(self, admin):
        r = admin.get(f"{BASE_URL}/api/contacts", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        ids = [c.get("id") for c in data]
        assert TestContacts.created_id in ids
        for c in data:
            assert "_id" not in c


# ----- Admin auth + stats -----
class TestAdmin:
    def test_admin_login_success(self, api):
        r = api.post(f"{BASE_URL}/api/admin/login", json={"token": ADMIN_TOKEN}, timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data.get("ok") is True
        assert data.get("token") == ADMIN_TOKEN

    def test_admin_login_wrong_token(self, api):
        r = api.post(f"{BASE_URL}/api/admin/login", json={"token": "wrong"}, timeout=15)
        assert r.status_code == 401

    def test_admin_stats_requires_token(self, api):
        r = api.get(f"{BASE_URL}/api/admin/stats", timeout=15)
        assert r.status_code == 401

    def test_admin_stats_returns_counts(self, admin):
        r = admin.get(f"{BASE_URL}/api/admin/stats", timeout=15)
        assert r.status_code == 200
        data = r.json()
        for k in ("consultations", "new_consultations", "contacts"):
            assert k in data
            assert isinstance(data[k], int)
            assert data[k] >= 0
        # consultations count should be at least 1 (we created one)
        assert data["consultations"] >= 1
        assert data["contacts"] >= 1
