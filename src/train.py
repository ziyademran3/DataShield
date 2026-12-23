"""Train the token-level LogisticRegression + Char TF-IDF PII detection model."""

from __future__ import annotations

import argparse
import ast
import json
from pathlib import Path
from typing import Any

import joblib
import pandas as pd
from scipy.sparse import hstack
from sklearn.feature_extraction import DictVectorizer
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

from src.features import align_spans_to_tokens, extract_token_dicts, tokenize_with_offsets


def parse_spans(raw_spans: Any) -> list[dict]:
    """Parse spans column from ndarray, list, JSON, or Python literal string."""
    if hasattr(raw_spans, "tolist"):
        raw_spans = raw_spans.tolist()
    if isinstance(raw_spans, str):
        try:
            raw_spans = json.loads(raw_spans)
        except json.JSONDecodeError:
            raw_spans = ast.literal_eval(raw_spans)
    return list(raw_spans or [])


def prepare_token_dataset(
    df: pd.DataFrame,
    max_rows: int | None = None,
    random_state: int = 42,
) -> tuple[list[str], list[dict[str, Any]], list[str]]:
    """Convert document rows into flat token strings, feature dicts, and labels."""
    if max_rows is not None and max_rows < len(df):
        df = df.sample(n=max_rows, random_state=random_state)

    token_strings: list[str] = []
    token_dicts: list[dict[str, Any]] = []
    token_labels: list[str] = []

    for _, row in df.iterrows():
        text = str(row["text"])
        spans = parse_spans(row["spans"])
        tokens = tokenize_with_offsets(text)
        if not tokens:
            continue
        dicts = extract_token_dicts(tokens)
        labels = align_spans_to_tokens(tokens, spans)

        token_strings.extend(tok for tok, _, _ in tokens)
        token_dicts.extend(dicts)
        token_labels.extend(labels)

    return token_strings, token_dicts, token_labels


def train_model(
    train_path: str,
    out_dir: str = "models",
    max_train_rows: int = 50000,
) -> Path:
    """Train LogisticRegression + DictVectorizer + Char TF-IDF and save bundle."""
    print(f"Loading training data from {train_path}...")
    train_df = pd.read_parquet(train_path, columns=["text", "spans", "locale"])
    rows_used = min(max_train_rows, len(train_df)) if max_train_rows else len(train_df)

    print(f"Preparing token features from {rows_used} documents...")
    tok_strs, tok_dicts, tok_labels = prepare_token_dataset(
        train_df, max_rows=max_train_rows
    )
    print(f"Total training tokens: {len(tok_strs):,}")

    dict_vec = DictVectorizer(sparse=True)
    tfidf_vec = TfidfVectorizer(
        analyzer="char_wb",
        ngram_range=(2, 4),
        max_features=30000,
        lowercase=True,
    )

    X_dict = dict_vec.fit_transform(tok_dicts)
    X_char = tfidf_vec.fit_transform(tok_strs)
    X = hstack([X_dict, X_char], format="csr")

    print("Training LogisticRegression classifier...")
    clf = LogisticRegression(
        max_iter=400,
        C=3.0,
        tol=1e-3,
        solver="lbfgs",
    )
    clf.fit(X, tok_labels)

    out_path = Path(out_dir)
    out_path.mkdir(parents=True, exist_ok=True)
    bundle_path = out_path / "model.joblib"

    bundle = {
        "model_name": "LogisticRegression + Char-TFIDF + Context Features",
        "dict_vectorizer": dict_vec,
        "char_tfidf": tfidf_vec,
        "classifier": clf,
        "classes": list(clf.classes_),
        "train_rows_used": rows_used,
        "train_rows_total": len(train_df),
        "train_tokens": len(tok_strs),
    }
    joblib.dump(bundle, bundle_path, compress=3)
    print(f"Saved model bundle to {bundle_path}")
    return bundle_path


def main() -> None:
    parser = argparse.ArgumentParser(description="Train DataShield PII model.")
    parser.add_argument(
        "--train-path",
        default=r"c:\Users\ziyad\Downloads\data\train-00000-of-00001.parquet",
    )
    parser.add_argument("--out-dir", default="models")
    parser.add_argument("--max-train-rows", type=int, default=50000)
    args = parser.parse_args()
    train_model(args.train_path, args.out_dir, max_train_rows=args.max_train_rows)


if __name__ == "__main__":
    main()
