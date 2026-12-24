"""Pydantic request and response schemas for the DataShield redaction API."""

from __future__ import annotations

from typing import Literal
from pydantic import BaseModel, Field


class RedactRequest(BaseModel):
    text: str = Field(..., description="Input text to scan and redact.")
    style: Literal["labels", "bars", "partial"] = Field(
        default="labels",
        description="Redaction replacement style: [LABEL], solid black bars, or partial masking.",
    )
    disabled_types: list[str] = Field(
        default_factory=list,
        description="List of type keys (e.g. 'email', 'person') to exclude from redaction.",
    )
    allowlist: list[str] = Field(
        default_factory=list,
        description="Case-insensitive terms or domains to exclude from redaction.",
    )
    ml_threshold: float = Field(
        default=0.65,
        ge=0.1,
        le=0.99,
        description="Minimum confidence threshold for ML token predictions.",
    )


class TextPart(BaseModel):
    is_redacted: bool
    text: str
    type: str | None = None
    label: str | None = None
    original: str | None = None
    source: str | None = None


class RedactedEntity(BaseModel):
    type: str
    label: str
    text: str
    replacement: str
    start: int
    end: int
    source: Literal["regex", "ml"]
    confidence: float


class TypeSummary(BaseModel):
    type: str
    label: str
    count: int


class RedactResponse(BaseModel):
    redacted_text: str
    total: int
    counts: dict[str, int]
    types: list[TypeSummary]
    parts: list[TextPart]
    entities: list[RedactedEntity]
