"""FastAPI application serving the DataShield API and static frontend."""

from __future__ import annotations

import json
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any

import joblib
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from src.redactor import HybridRedactor
from src.schemas import RedactRequest, RedactResponse

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "models" / "model.joblib"
METRICS_PATH = BASE_DIR / "reports" / "metrics.json"
STATIC_DIR = BASE_DIR / "static"


def _load_model_bundle() -> dict[str, Any] | None:
    if MODEL_PATH.exists():
        return joblib.load(MODEL_PATH)
    return None


def _get_redactor() -> HybridRedactor:
    if getattr(_get_redactor, "_cached", None) is None or (
        _get_redactor._cached.model_bundle is None and MODEL_PATH.exists()
    ):
        _get_redactor._cached = HybridRedactor(model_bundle=_load_model_bundle())
    return _get_redactor._cached


@asynccontextmanager
async def lifespan(_: FastAPI):
    _get_redactor()
    yield


app = FastAPI(
    title="DataShield API",
    description="Hybrid ML + Regex Personal Data Redaction Tool",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health() -> dict[str, Any]:
    redactor = _get_redactor()
    return {
        "status": "ok",
        "model_loaded": redactor.model_bundle is not None,
    }


@app.get("/api/model-info")
def model_info() -> dict[str, Any]:
    if METRICS_PATH.exists():
        return json.loads(METRICS_PATH.read_text(encoding="utf-8"))
    return {
        "status": "untrained",
        "model_name": "LogisticRegression + Char-TFIDF + Context Features",
        "overall": {"precision": None, "recall": None, "f1": None},
        "per_label": [],
        "dataset": {},
        "trained_at": None,
    }


@app.post("/api/redact", response_model=RedactResponse)
def redact_text(req: RedactRequest) -> RedactResponse:
    redactor = _get_redactor()
    return redactor.redact(
        text=req.text,
        style=req.style,
        disabled_types=req.disabled_types,
        allowlist=req.allowlist,
        ml_threshold=req.ml_threshold,
    )


if STATIC_DIR.exists():
    app.mount("/", StaticFiles(directory=str(STATIC_DIR), html=True), name="static")
