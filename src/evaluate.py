"""Evaluate the trained PII detection model on the held-out test Parquet set."""

from __future__ import annotations

import argparse
import json
from datetime import datetime, timezone
from pathlib import Path

import joblib
import pandas as pd
from scipy.sparse import hstack
from sklearn.metrics import classification_report, precision_recall_fscore_support

from src.train import prepare_token_dataset


def evaluate_model(
    model_path: str,
    test_path: str,
    out_path: str = "reports/metrics.json",
    max_test_rows: int = 10000,
) -> dict:
    """Evaluate saved model bundle on test data and write metrics.json."""
    print(f"Loading model from {model_path}...")
    bundle = joblib.load(model_path)
    dict_vec = bundle["dict_vectorizer"]
    tfidf_vec = bundle["char_tfidf"]
    clf = bundle["classifier"]

    print(f"Loading test data from {test_path}...")
    test_df = pd.read_parquet(test_path, columns=["text", "spans", "locale"])
    rows_used = min(max_test_rows, len(test_df)) if max_test_rows else len(test_df)

    tok_strs, tok_dicts, y_true = prepare_token_dataset(
        test_df, max_rows=max_test_rows
    )
    print(f"Evaluating on {len(tok_strs):,} tokens from {rows_used} test documents...")

    X_dict = dict_vec.transform(tok_dicts)
    X_char = tfidf_vec.transform(tok_strs)
    X = hstack([X_dict, X_char], format="csr")
    y_pred = clf.predict(X)

    pii_labels = sorted(lbl for lbl in set(y_true) | set(y_pred) if lbl != "O")
    prec, rec, f1, _ = precision_recall_fscore_support(
        y_true,
        y_pred,
        labels=pii_labels,
        average="micro",
        zero_division=0,
    )

    report = classification_report(
        y_true,
        y_pred,
        labels=pii_labels,
        output_dict=True,
        zero_division=0,
    )

    per_label = []
    for lbl in pii_labels:
        stats = report.get(lbl, {})
        per_label.append(
            {
                "label": lbl,
                "precision": round(float(stats.get("precision", 0.0)), 4),
                "recall": round(float(stats.get("recall", 0.0)), 4),
                "f1": round(float(stats.get("f1-score", 0.0)), 4),
                "support": int(stats.get("support", 0)),
            }
        )

    per_label.sort(key=lambda item: item["support"], reverse=True)

    metrics = {
        "status": "trained",
        "model_name": bundle.get("model_name", "LogisticRegression + Char-TFIDF"),
        "overall": {
            "precision": round(float(prec), 4),
            "recall": round(float(rec), 4),
            "f1": round(float(f1), 4),
        },
        "per_label": per_label,
        "dataset": {
            "train_rows_total": int(bundle.get("train_rows_total", 0)),
            "train_rows_used": int(bundle.get("train_rows_used", 0)),
            "test_rows_total": len(test_df),
            "test_rows_used": rows_used,
            "test_tokens": len(tok_strs),
        },
        "trained_at": datetime.now(timezone.utc).isoformat(),
    }

    metrics_file = Path(out_path)
    metrics_file.parent.mkdir(parents=True, exist_ok=True)
    metrics_file.write_text(json.dumps(metrics, indent=2), encoding="utf-8")
    print(f"Saved metrics to {metrics_file}")
    print(
        f"Overall PII Micro Precision={metrics['overall']['precision']:.4f}, "
        f"Recall={metrics['overall']['recall']:.4f}, F1={metrics['overall']['f1']:.4f}"
    )
    return metrics


def main() -> None:
    parser = argparse.ArgumentParser(description="Evaluate DataShield PII model.")
    parser.add_argument("--model-path", default="models/model.joblib")
    parser.add_argument(
        "--test-path",
        default=r"c:\Users\ziyad\Downloads\data\test-00000-of-00001.parquet",
    )
    parser.add_argument("--out-path", default="reports/metrics.json")
    parser.add_argument("--max-test-rows", type=int, default=10000)
    args = parser.parse_args()
    evaluate_model(
        args.model_path,
        args.test_path,
        args.out_path,
        max_test_rows=args.max_test_rows,
    )


if __name__ == "__main__":
    main()
