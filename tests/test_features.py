"""Tests for token offset tokenization, feature extraction, and span alignment."""

from src.features import (
    align_spans_to_tokens,
    extract_token_dicts,
    normalize_label,
    tokenize_with_offsets,
)


def test_tokenize_with_offsets_preserves_exact_slices() -> None:
    text = "Email: ali.hassan@test.com! ID 29901011234567"
    tokens = tokenize_with_offsets(text)
    assert len(tokens) > 0
    for tok, start, end in tokens:
        assert text[start:end] == tok
    assert tokens[0][0] == "Email"


def test_extract_token_dicts_includes_context_and_shape() -> None:
    tokens = tokenize_with_offsets("My name is Jason, born 1987.")
    feats = extract_token_dicts(tokens)
    assert len(feats) == len(tokens)

    # Find "Jason"
    jason_idx = next(i for i, (tok, _, _) in enumerate(tokens) if tok == "Jason")
    jason_feat = feats[jason_idx]
    assert jason_feat["word_lower"] == "jason"
    assert jason_feat["is_title"] is True
    assert jason_feat["prev_word"] == "is"
    assert jason_feat["next_word"] == ","


def test_align_spans_to_tokens_maps_entities_and_outside() -> None:
    text = "I, Jason, live at 87 Avenida De La Estrella."
    tokens = tokenize_with_offsets(text)
    spans = [
        {"start": 3, "end": 8, "label": "first_name"},
        {"start": 18, "end": 43, "label": "street_address"},
    ]
    labels = align_spans_to_tokens(tokens, spans)
    assert len(labels) == len(tokens)

    tok_map = {tok: lbl for (tok, _, _), lbl in zip(tokens, labels)}
    assert tok_map["I"] == "O"
    assert tok_map["Jason"] == "PERSON"
    assert tok_map["87"] == "ADDRESS"
    assert tok_map["Estrella"] == "ADDRESS"
    assert normalize_label("email") == "EMAIL"
