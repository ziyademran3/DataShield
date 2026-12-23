"""Tokenization with character offsets, feature extraction, and span alignment."""

from __future__ import annotations

import re
from typing import Any

TOKEN_PATTERN = re.compile(r"\w+|[^\w\s]", re.UNICODE)

# Map fine-grained dataset labels into clean, consistent PII categories.
LABEL_MAP: dict[str, str] = {
    "first_name": "PERSON",
    "last_name": "PERSON",
    "middle_name": "PERSON",
    "name": "PERSON",
    "email": "EMAIL",
    "phone_number": "PHONE",
    "fax_number": "PHONE",
    "street_address": "ADDRESS",
    "city": "ADDRESS",
    "state": "ADDRESS",
    "country": "ADDRESS",
    "county": "ADDRESS",
    "postcode": "ADDRESS",
    "coordinate": "ADDRESS",
    "ssn": "ID_NUMBER",
    "national_id": "ID_NUMBER",
    "tax_id": "ID_NUMBER",
    "passport_number": "ID_NUMBER",
    "driver_license": "ID_NUMBER",
    "certificate_license_number": "ID_NUMBER",
    "customer_id": "ID_NUMBER",
    "employee_id": "ID_NUMBER",
    "account_number": "ID_NUMBER",
    "vehicle_identifier": "ID_NUMBER",
    "biometric_identifier": "ID_NUMBER",
    "credit_debit_card": "CARD",
    "ipv4": "IP",
    "ipv6": "IP",
    "url": "URL",
    "company_name": "ORG",
    "date_of_birth": "DATE",
    "date": "DATE",
    "time": "DATE",
    "date_time": "DATE",
    "password": "CREDENTIAL",
    "pin": "CREDENTIAL",
    "api_key": "CREDENTIAL",
    "user_name": "USERNAME",
}


def normalize_label(raw_label: str) -> str:
    """Normalize a raw dataset span label into a canonical PII category."""
    cleaned = str(raw_label).strip().lower()
    if not cleaned or cleaned == "o":
        return "O"
    return LABEL_MAP.get(cleaned, "OTHER_PII")


def tokenize_with_offsets(text: str) -> list[tuple[str, int, int]]:
    """Split text into (token, start, end) tuples preserving exact char offsets."""
    return [(m.group(0), m.start(), m.end()) for m in TOKEN_PATTERN.finditer(text)]


def _token_shape(token: str) -> str:
    """Compact orthographic shape signature for a token."""
    if token.isdigit():
        return f"D{min(len(token), 6)}"
    if token.isalpha():
        if token.isupper():
            return "UPPER"
        if token.istitle():
            return "TITLE"
        return "lower"
    if any(ch.isdigit() for ch in token):
        return "ALNUM"
    return "PUNCT"


def _length_bucket(length: int) -> str:
    if length <= 2:
        return "xs"
    if length <= 5:
        return "sm"
    if length <= 10:
        return "md"
    return "lg"


def extract_token_dicts(tokens: list[tuple[str, int, int]]) -> list[dict[str, Any]]:
    """Build context-aware feature dictionaries for a sequence of tokens."""
    features: list[dict[str, Any]] = []
    n = len(tokens)
    for i, (tok, _, _) in enumerate(tokens):
        low = tok.lower()
        prev_tok = tokens[i - 1][0] if i > 0 else "<BOS>"
        next_tok = tokens[i + 1][0] if i + 1 < n else "<EOS>"
        prev2_tok = tokens[i - 2][0] if i > 1 else "<BOS2>"
        next2_tok = tokens[i + 2][0] if i + 2 < n else "<EOS2>"

        features.append(
            {
                "word_lower": low,
                "prefix2": low[:2],
                "prefix3": low[:3],
                "suffix2": low[-2:],
                "suffix3": low[-3:],
                "shape": _token_shape(tok),
                "len_bucket": _length_bucket(len(tok)),
                "is_digit": tok.isdigit(),
                "has_digit": any(c.isdigit() for c in tok),
                "is_title": tok.istitle(),
                "is_upper": tok.isupper(),
                "is_punct": not tok.isalnum(),
                "prev_word": prev_tok.lower(),
                "prev_shape": _token_shape(prev_tok) if i > 0 else "<BOS>",
                "prev2_word": prev2_tok.lower(),
                "next_word": next_tok.lower(),
                "next_shape": _token_shape(next_tok) if i + 1 < n else "<EOS>",
                "next2_word": next2_tok.lower(),
            }
        )
    return features


def align_spans_to_tokens(
    tokens: list[tuple[str, int, int]],
    spans: list[dict[str, Any]],
) -> list[str]:
    """Align character-level spans to token indices, returning canonical labels."""
    labels = ["O"] * len(tokens)
    if not spans:
        return labels

    parsed_spans: list[tuple[int, int, str]] = []
    for sp in spans:
        if not isinstance(sp, dict):
            continue
        start = int(sp.get("start", -1))
        end = int(sp.get("end", -1))
        raw_lbl = sp.get("label") or sp.get("entity_type") or sp.get("type") or ""
        norm_lbl = normalize_label(str(raw_lbl))
        if start >= 0 and end > start and norm_lbl != "O":
            parsed_spans.append((start, end, norm_lbl))

    for idx, (_, tok_start, tok_end) in enumerate(tokens):
        for sp_start, sp_end, lbl in parsed_spans:
            if tok_start < sp_end and tok_end > sp_start:
                labels[idx] = lbl
                break

    return labels
