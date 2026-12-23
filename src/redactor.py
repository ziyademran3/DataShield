"""Hybrid PII redaction engine combining deterministic Regex and ML token classification."""

from __future__ import annotations

import re
from collections import Counter
from dataclasses import dataclass
from typing import Any

from scipy.sparse import hstack

from src.features import extract_token_dicts, tokenize_with_offsets
from src.schemas import RedactResponse, RedactedEntity, TextPart, TypeSummary


@dataclass(frozen=True)
class RegexRule:
    type_key: str
    label: str
    pattern: re.Pattern[str]


_DIGIT_TRANS = str.maketrans("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹", "01234567890123456789")

REGEX_RULES: tuple[RegexRule, ...] = (
    RegexRule("email", "EMAIL", re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+")),
    RegexRule("nid", "NATIONAL ID", re.compile(r"\b[23]\d{13}\b")),
    RegexRule("card", "CREDIT CARD", re.compile(r"\b(?:\d[ -]?){12,15}\d\b")),
    RegexRule(
        "phone",
        "PHONE",
        re.compile(r"(?:\+20[ -]?|\b0)1[0125](?:[ -]?\d){8}\b|\+\d{1,3}(?:[ -]?\d){7,12}\b"),
    ),
    RegexRule(
        "ip",
        "IP ADDRESS",
        re.compile(
            r"\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b"
        ),
    ),
)

ML_TYPE_META: dict[str, tuple[str, str]] = {
    "PERSON": ("person", "PERSON"),
    "EMAIL": ("email", "EMAIL"),
    "PHONE": ("phone", "PHONE"),
    "ADDRESS": ("address", "ADDRESS"),
    "ID_NUMBER": ("id_number", "ID NUMBER"),
    "CARD": ("card", "CREDIT CARD"),
    "IP": ("ip", "IP ADDRESS"),
    "URL": ("url", "URL"),
    "ORG": ("org", "ORGANIZATION"),
    "DATE": ("date", "DATE"),
    "CREDENTIAL": ("credential", "CREDENTIAL"),
    "USERNAME": ("username", "USERNAME"),
    "OTHER_PII": ("other_pii", "PII"),
}


@dataclass
class _CandidateSpan:
    type_key: str
    label: str
    start: int
    end: int
    source: str
    confidence: float
    priority: int  # 1 = regex (highest), 0 = ml


class HybridRedactor:
    """Detects and redacts PII using Regex rules + trained LogisticRegression model."""

    def __init__(self, model_bundle: dict[str, Any] | None = None, ml_threshold: float = 0.55) -> None:
        self.model_bundle = model_bundle
        self.ml_threshold = ml_threshold

    def _detect_regex(self, text: str) -> list[_CandidateSpan]:
        normalized = text.translate(_DIGIT_TRANS)
        candidates: list[_CandidateSpan] = []
        for rule in REGEX_RULES:
            for match in rule.pattern.finditer(normalized):
                if match.start() < match.end():
                    candidates.append(
                        _CandidateSpan(
                            type_key=rule.type_key,
                            label=rule.label,
                            start=match.start(),
                            end=match.end(),
                            source="regex",
                            confidence=1.0,
                            priority=1,
                        )
                    )
        return candidates

    def _detect_ml(self, text: str, ml_threshold: float | None = None) -> list[_CandidateSpan]:
        if not self.model_bundle:
            return []

        threshold = self.ml_threshold if ml_threshold is None else ml_threshold

        tokens = tokenize_with_offsets(text)
        if not tokens:
            return []

        dict_vec = self.model_bundle["dict_vectorizer"]
        tfidf_vec = self.model_bundle["char_tfidf"]
        clf = self.model_bundle["classifier"]

        tok_dicts = extract_token_dicts(tokens)
        tok_strs = [tok for tok, _, _ in tokens]

        X_dict = dict_vec.transform(tok_dicts)
        X_char = tfidf_vec.transform(tok_strs)
        X = hstack([X_dict, X_char], format="csr") if hasattr(X_dict, "shape") else X_dict

        probs = clf.predict_proba(X)
        classes = list(clf.classes_)

        token_preds: list[tuple[str, float, int, int]] = []
        for (_, start, end), prob_row in zip(tokens, probs):
            best_idx = max(range(len(prob_row)), key=lambda idx: prob_row[idx])
            best_cls = str(classes[best_idx])
            best_prob = float(prob_row[best_idx])
            if best_cls != "O" and best_prob >= threshold:
                token_preds.append((best_cls, best_prob, start, end))
            else:
                token_preds.append(("O", best_prob, start, end))

        merged: list[_CandidateSpan] = []
        current: _CandidateSpan | None = None
        current_probs: list[float] = []

        for cls, prob, start, end in token_preds:
            if cls == "O":
                if current is not None:
                    current.confidence = round(sum(current_probs) / len(current_probs), 4)
                    merged.append(current)
                    current = None
                    current_probs = []
                continue

            type_key, label = ML_TYPE_META.get(cls, ("other_pii", cls))
            if (
                current is not None
                and current.type_key == type_key
                and text[current.end : start].strip() == ""
            ):
                current.end = end
                current_probs.append(prob)
            else:
                if current is not None:
                    current.confidence = round(sum(current_probs) / len(current_probs), 4)
                    merged.append(current)
                current = _CandidateSpan(
                    type_key=type_key,
                    label=label,
                    start=start,
                    end=end,
                    source="ml",
                    confidence=round(prob, 4),
                    priority=0,
                )
                current_probs = [prob]

        if current is not None:
            current.confidence = round(sum(current_probs) / len(current_probs), 4)
            merged.append(current)

        return merged

    @staticmethod
    def _resolve_overlaps(candidates: list[_CandidateSpan]) -> list[_CandidateSpan]:
        ordered = sorted(
            candidates,
            key=lambda c: (-c.priority, -(c.end - c.start), c.start),
        )
        accepted: list[_CandidateSpan] = []
        for cand in ordered:
            if any(cand.start < acc.end and cand.end > acc.start for acc in accepted):
                continue
            accepted.append(cand)
        accepted.sort(key=lambda c: c.start)
        return accepted

    @staticmethod
    def _partial_mask(original: str, type_key: str) -> str:
        if type_key == "email" or "@" in original:
            local, _, domain = original.partition("@")
            prefix = local[0] if local else ""
            return f"{prefix}***@{domain}"
        if type_key == "ip" and original.count(".") == 3:
            parts = original.split(".")
            return f"{parts[0]}.{parts[1]}.*.*"
        if type_key in {"phone", "nid", "card", "id_number"}:
            if len(original) > 5:
                return "*" * min(max(len(original) - 4, 2), 8) + original[-4:]
            if len(original) > 2:
                return "*" * (len(original) - 2) + original[-2:]
            return "*" * len(original)
        if len(original) <= 2:
            return "*" * len(original)
        if len(original) <= 5:
            return original[0] + "*" * (len(original) - 1)
        return f"{original[0]}***{original[-1]}"

    @staticmethod
    def _format_replacement(
        original: str, label: str, style: str, type_key: str = ""
    ) -> str:
        if style == "bars":
            return "█" * min(len(original), 16)
        if style == "partial":
            return HybridRedactor._partial_mask(original, type_key)
        return f"[{label}]"

    def redact(
        self,
        text: str,
        style: str = "labels",
        disabled_types: list[str] | None = None,
        allowlist: list[str] | None = None,
        ml_threshold: float | None = None,
    ) -> RedactResponse:
        if not text:
            return RedactResponse(
                redacted_text="",
                total=0,
                counts={},
                types=[],
                parts=[],
                entities=[],
            )

        disabled = {t.strip().lower() for t in (disabled_types or [])}
        allow_terms = [term.strip().lower() for term in (allowlist or []) if term.strip()]
        all_candidates = self._detect_regex(text) + self._detect_ml(
            text, ml_threshold=ml_threshold
        )
        filtered = [
            c
            for c in all_candidates
            if c.type_key not in disabled
            and not any(
                term in text[c.start : c.end].strip().lower() for term in allow_terms
            )
        ]
        resolved = self._resolve_overlaps(filtered)

        parts: list[TextPart] = []
        entities: list[RedactedEntity] = []
        counts: Counter[str] = Counter()
        type_labels: dict[str, str] = {}
        cursor = 0

        for span in resolved:
            if span.start > cursor:
                parts.append(TextPart(is_redacted=False, text=text[cursor : span.start]))

            original = text[span.start : span.end]
            replacement = self._format_replacement(
                original, span.label, style, type_key=span.type_key
            )

            parts.append(
                TextPart(
                    is_redacted=True,
                    text=replacement,
                    type=span.type_key,
                    label=span.label,
                    original=original,
                    source=span.source,
                )
            )
            entities.append(
                RedactedEntity(
                    type=span.type_key,
                    label=span.label,
                    text=original,
                    replacement=replacement,
                    start=span.start,
                    end=span.end,
                    source=span.source,  # type: ignore[arg-type]
                    confidence=span.confidence,
                )
            )
            counts[span.type_key] += 1
            type_labels[span.type_key] = span.label
            cursor = span.end

        if cursor < len(text):
            parts.append(TextPart(is_redacted=False, text=text[cursor:]))

        redacted_text = "".join(p.text for p in parts)
        type_summaries = [
            TypeSummary(type=t, label=type_labels[t], count=c)
            for t, c in counts.most_common()
        ]

        return RedactResponse(
            redacted_text=redacted_text,
            total=len(entities),
            counts=dict(counts),
            types=type_summaries,
            parts=parts,
            entities=entities,
        )
