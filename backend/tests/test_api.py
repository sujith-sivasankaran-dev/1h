"""Backend API tests for 1H FITNESS landing page."""
import os
import pytest
import requests
from dotenv import load_dotenv
from pathlib import Path

# Load REACT_APP_BACKEND_URL from frontend .env
load_dotenv(Path(__file__).resolve().parents[2] / "frontend" / ".env")
BASE_URL = os.environ["REACT_APP_BACKEND_URL"].rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Root ----------
class TestRoot:
    def test_root_message(self, client):
        r = client.get(f"{API}/")
        assert r.status_code == 200
        assert r.json() == {"message": "1H FITNESS API"}


# ---------- Leads ----------
class TestLeads:
    def test_create_lead_success(self, client):
        payload = {
            "name": "TEST_John Doe",
            "email": "TEST_john@example.com",
            "phone": "+15551234567",
            "goal": "Strength",
            "message": "looking forward",
        }
        r = client.post(f"{API}/leads", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["phone"] == payload["phone"]
        assert data["goal"] == payload["goal"]
        assert data["message"] == payload["message"]
        assert "created_at" in data
        # _id from mongo must NOT leak
        assert "_id" not in data

    def test_create_lead_optional_message(self, client):
        payload = {
            "name": "TEST_Jane",
            "email": "TEST_jane@example.com",
            "phone": "+15551112222",
            "goal": "Fat loss",
        }
        r = client.post(f"{API}/leads", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert data["message"] == ""

    def test_create_lead_invalid_email(self, client):
        payload = {
            "name": "TEST_Bad",
            "email": "not-an-email",
            "phone": "+15551112222",
            "goal": "Muscle",
        }
        r = client.post(f"{API}/leads", json=payload)
        assert r.status_code == 422

    def test_create_lead_missing_name(self, client):
        payload = {
            "email": "TEST_x@example.com",
            "phone": "+15551112222",
            "goal": "Muscle",
        }
        r = client.post(f"{API}/leads", json=payload)
        assert r.status_code == 422

    def test_create_lead_missing_phone(self, client):
        payload = {
            "name": "TEST_NoPhone",
            "email": "TEST_np@example.com",
            "goal": "Muscle",
        }
        r = client.post(f"{API}/leads", json=payload)
        assert r.status_code == 422

    def test_create_lead_empty_name(self, client):
        payload = {
            "name": "",
            "email": "TEST_empty@example.com",
            "phone": "+15551112222",
            "goal": "Muscle",
        }
        r = client.post(f"{API}/leads", json=payload)
        assert r.status_code == 422

    def test_list_leads(self, client):
        # Ensure at least one lead exists
        client.post(f"{API}/leads", json={
            "name": "TEST_ListSeed",
            "email": "TEST_seed@example.com",
            "phone": "+15559998888",
            "goal": "Strength",
        })
        r = client.get(f"{API}/leads")
        assert r.status_code == 200
        rows = r.json()
        assert isinstance(rows, list)
        assert len(rows) >= 1
        # _id should not leak
        for row in rows:
            assert "_id" not in row
            assert "id" in row
            assert "name" in row
            assert "email" in row
            assert "created_at" in row
        # Newest first - find our seed
        seed = next((x for x in rows if x["email"] == "TEST_seed@example.com"), None)
        assert seed is not None


# ---------- Status (existing) ----------
class TestStatus:
    def test_create_and_get_status(self, client):
        r = client.post(f"{API}/status", json={"client_name": "TEST_client"})
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["client_name"] == "TEST_client"
        assert "id" in data
        assert "timestamp" in data

        r2 = client.get(f"{API}/status")
        assert r2.status_code == 200
        rows = r2.json()
        assert isinstance(rows, list)
        for row in rows:
            assert "_id" not in row
        assert any(x["client_name"] == "TEST_client" for x in rows)
