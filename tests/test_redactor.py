"""Tests for the HybridRedactor engine (Regex + ML + overlap resolution)."""

from unittest.mock import MagicMock

from src.redactor import HybridRedactor


def _make_regex_only_redactor() -> HybridRedactor:
    return HybridRedactor(model_bundle=None)


def test_regex_detects_email_nid_card_phone_and_ip() -> None:
    redactor = _make_regex_only_redactor()
    text = (
        "Contact ali.hassan@mail.com, phone 01012345678, "
        "NID 29901011234567, IP 192.168.1.10, card 4111-2222-3333-4444."
    )
    res = redactor.redact(text, style="labels", disabled_types=[])
    assert res.total == 5
    assert "[EMAIL]" in res.redacted_text
    assert "[PHONE]" in res.redacted_text
    assert "[NATIONAL ID]" in res.redacted_text
    assert "[IP ADDRESS]" in res.redacted_text
    assert "[CREDIT CARD]" in res.redacted_text
    assert "ali.hassan@mail.com" not in res.redacted_text


def test_bars_style_replaces_with_blocks_capped_at_16() -> None:
    redactor = _make_regex_only_redactor()
    res = redactor.redact(
        "Email very.long.address.example@company.org ok",
        style="bars",
        disabled_types=[],
    )
    assert res.total == 1
    assert "█" * 16 in res.redacted_text
    assert "█" * 17 not in res.redacted_text


def test_disabled_types_skips_excluded_category() -> None:
    redactor = _make_regex_only_redactor()
    res = redactor.redact(
        "Email a@b.com and IP 10.0.0.1",
        style="labels",
        disabled_types=["email"],
    )
    assert res.total == 1
    assert "a@b.com" in res.redacted_text
    assert "[IP ADDRESS]" in res.redacted_text


def test_ml_predictions_merge_and_yield_to_regex_on_overlap() -> None:
    mock_dict_vec = MagicMock()
    mock_tfidf = MagicMock()
    mock_clf = MagicMock()

    # Tokens for: "Jason called ali@test.com" -> ["Jason", "called", "ali", "@", "test", ".", "com"]
    mock_dict_vec.transform.return_value = [[0]] * 7
    mock_tfidf.transform.return_value = [[0]] * 7
    mock_clf.classes_ = ["EMAIL", "O", "PERSON"]
    # Simulate ML predicting PERSON on "Jason", O on "called", PERSON on "ali" (overlapping email)
    mock_clf.predict_proba.return_value = [
        [0.05, 0.05, 0.90],  # Jason -> PERSON
        [0.02, 0.95, 0.03],  # called -> O
        [0.10, 0.10, 0.80],  # ali -> PERSON (should lose to Regex EMAIL)
        [0.90, 0.05, 0.05],
        [0.90, 0.05, 0.05],
        [0.05, 0.90, 0.05],
        [0.90, 0.05, 0.05],
    ]

    bundle = {
        "dict_vectorizer": mock_dict_vec,
        "char_tfidf": mock_tfidf,
        "classifier": mock_clf,
    }
    redactor = HybridRedactor(model_bundle=bundle, ml_threshold=0.55)
    res = redactor.redact("Jason called ali@test.com", style="labels")

    assert res.redacted_text == "[PERSON] called [EMAIL]"
    assert res.total == 2


def test_regex_detects_arabic_indic_numerals() -> None:
    redactor = _make_regex_only_redactor()
    text = "الرقم القومي ٢٩٩٠٥١٢١٢٣٤٥٦٧ ورقم الهاتف ٠١٠١٢٣٤٥٦٧٨"
    res = redactor.redact(text, style="labels", disabled_types=[])
    assert res.total == 2
    assert res.redacted_text == "الرقم القومي [NATIONAL ID] ورقم الهاتف [PHONE]"


def test_partial_masking_style_preserves_context() -> None:
    redactor = _make_regex_only_redactor()
    text = "Email jason.miller@company.io, phone 01012345678, IP 192.168.14.22."
    res = redactor.redact(text, style="partial")
    assert res.total == 3
    assert "j***@company.io" in res.redacted_text
    assert "*******5678" in res.redacted_text
    assert "192.168.*.*" in res.redacted_text


def test_allowlist_skips_matching_terms_case_insensitively() -> None:
    redactor = _make_regex_only_redactor()
    text = "Support: help@DataShield.io or personal@gmail.com"
    res = redactor.redact(text, style="labels", allowlist=["datashield.io"])
    assert res.total == 1
    assert "help@DataShield.io" in res.redacted_text
    assert "[EMAIL]" in res.redacted_text


def test_ml_threshold_override_filters_low_confidence_predictions() -> None:
    mock_dict_vec = MagicMock()
    mock_tfidf = MagicMock()
    mock_clf = MagicMock()

    mock_dict_vec.transform.return_value = [[0]]
    mock_tfidf.transform.return_value = [[0]]
    mock_clf.classes_ = ["O", "PERSON"]
    mock_clf.predict_proba.return_value = [[0.30, 0.70]]  # 0.70 confidence

    bundle = {
        "dict_vectorizer": mock_dict_vec,
        "char_tfidf": mock_tfidf,
        "classifier": mock_clf,
    }
    redactor = HybridRedactor(model_bundle=bundle, ml_threshold=0.55)
    assert redactor.redact("Jason", ml_threshold=0.55).total == 1
    assert redactor.redact("Jason", ml_threshold=0.80).total == 0
