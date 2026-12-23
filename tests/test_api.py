"""API endpoint tests for the DataShield FastAPI backend."""

from fastapi.testclient import TestClient

from src.main import app


client = TestClient(app)


def test_health_endpoint_returns_ok() -> None:
    resp = client.get("/api/health")
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "ok"
    assert isinstance(data["model_loaded"], bool)


def test_model_info_endpoint_returns_expected_structure() -> None:
    resp = client.get("/api/model-info")
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] in ("trained", "untrained")
    assert "overall" in data
    assert "per_label" in data


def test_redact_endpoint_labels_and_bars() -> None:
    payload = {
        "text": "Email ali@test.com, phone 01012345678, NID 29901011234567.",
        "style": "labels",
        "disabled_types": [],
    }
    resp = client.post("/api/redact", json=payload)
    assert resp.status_code == 200
    data = resp.json()
    assert data["total"] >= 3
    assert "[EMAIL]" in data["redacted_text"]
    assert "[PHONE]" in data["redacted_text"]
    assert "[NATIONAL ID]" in data["redacted_text"]

    payload["style"] = "bars"
    resp_bars = client.post("/api/redact", json=payload)
    assert resp_bars.status_code == 200
    assert "█" in resp_bars.json()["redacted_text"]


def test_redact_empty_text_returns_zero_entities() -> None:
    resp = client.post("/api/redact", json={"text": "", "style": "labels"})
    assert resp.status_code == 200
    data = resp.json()
    assert data["total"] == 0
    assert data["entities"] == []
    assert data["redacted_text"] == ""


def test_redact_partial_style_and_allowlist() -> None:
    payload = {
        "text": "Contact support@company.io or ali@gmail.com, phone 01012345678.",
        "style": "partial",
        "allowlist": ["company.io"],
        "ml_threshold": 0.6,
    }
    resp = client.post("/api/redact", json=payload)
    assert resp.status_code == 200
    data = resp.json()
    assert "support@company.io" in data["redacted_text"]
    assert "a***@gmail.com" in data["redacted_text"]
    assert "*******5678" in data["redacted_text"]
