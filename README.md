# DataShield — Personal Data Redaction Tool

**Redact • Protect • Stay Private**

A hybrid Personal Data Redaction system combining deterministic **Regex rules** with a **Logistic Regression + Character TF-IDF** token classifier, served via **FastAPI** and a 4-page web interface.

## Project Structure

```text
personal-data-redaction-tool/
├── data/               # Dataset metadata & sample inputs
├── models/             # Trained ML model bundle (model.joblib)
├── reports/            # Evaluation metrics report (metrics.json)
├── src/                # Core source code (ML pipeline + Redactor + FastAPI)
│   ├── features.py     # Offset-preserving tokenizer & context/shape features
│   ├── train.py        # Model training script
│   ├── evaluate.py     # Held-out test evaluation script
│   ├── redactor.py     # Hybrid Regex + ML redaction engine
│   ├── schemas.py      # API request/response schemas
│   └── main.py         # FastAPI server & static file mount
├── static/             # Frontend web pages (Home, Tool, How it works, Model)
├── tests/              # Automated pytest suite
├── .gitattributes
├── .gitignore
├── README.md
└── requirements.txt
```

## Quickstart

```powershell
# 1. Install dependencies
pip install -r requirements.txt

# 2. (Optional) Retrain & re-evaluate the model
python -m src.train
python -m src.evaluate

# 3. Run all tests
pytest -v

# 4. Start the web application
uvicorn src.main:app --host 127.0.0.1 --port 8000
```

Open `http://127.0.0.1:8000` in your browser.
