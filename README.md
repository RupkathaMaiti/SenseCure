# SenseCure — AI Health Intelligence Platform

SenseCure is an AI-powered health intelligence platform that provides disease risk assessments using machine learning. Users can enter clinical data and receive instant, colour-coded risk predictions for conditions like heart disease and hypertension.

---

## Features

- **Heart Disease Risk Assessment** — 13-feature ML model (Random Forest, ~82% accuracy) predicts cardiovascular risk
- **Hypertension Risk Assessment** — 10-feature ML pipeline predicts hypertension risk with categorical preprocessing
- **Colour-coded results** — Low / Moderate / High risk levels with probability percentages
- **Privacy-first** — no user data is stored; all predictions are stateless
- **Modular dashboard** — hash-based routing for multiple health categories

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4 |
| Backend | Python, FastAPI, Uvicorn |
| ML | scikit-learn (Random Forest), pandas, joblib |
| Data | CSV datasets (cardiovascular, cancer, metabolic) |

---

## Project Structure

```
SenseCure/
├── Backend/
│   ├── main.py                  # FastAPI app with /predict and /predict-hypertension endpoints
│   ├── train_model.py           # Heart disease model training script
│   ├── model.pkl                # Trained heart disease model
│   └── requirements.txt
├── Frontend/
│   ├── src/
│   │   ├── App.tsx              # Landing page and hash-based router
│   │   ├── Dashboards.tsx       # Dashboard layout and assessment routing
│   │   ├── HeartDiseaseAssessment.tsx
│   │   ├── HypertensionAssessment.tsx
│   │   └── assets/
│   │       └── hypertension_prediction_model.pkl
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
└── datasets/
    └── cardiovascular/
        ├── heart_disease.csv
        ├── hypertension.csv    # 1985 rows, 11 columns
        └── stroke_risk.csv
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.11+ (recommend `dl311` conda environment)
- Anaconda / conda (optional but recommended)

### 1. Clone the repository

```bash
git clone https://github.com/RupkathaMaiti/SenseCure.git
cd SenseCure
```

### 2. Backend setup

```bash
cd Backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`.

### 3. Train the hypertension model (first time only)

Open `Frontend/src/assets/hypertension.ipynb` in Jupyter using the `dl311` conda environment and run all cells. The last cell saves the model to `Frontend/src/assets/hypertension_prediction_model.pkl`.

### 4. Frontend setup

```bash
cd Frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## API Endpoints

### `POST /predict` — Heart Disease

```json
{
  "age": 52, "sex": 1, "cp": 0, "trestbps": 125, "chol": 212,
  "fbs": 0, "restecg": 1, "thalach": 168, "exang": 0,
  "oldpeak": 1.0, "slope": 2, "ca": 0, "thal": 2
}
```

### `POST /predict-hypertension` — Hypertension

```json
{
  "Age": 45, "Salt_Intake": 8.5, "Stress_Score": 6,
  "BP_History": "Prehypertension", "Sleep_Duration": 6.5,
  "BMI": 27.3, "Medication": "None", "Family_History": "Yes",
  "Exercise_Level": "Low", "Smoking_Status": "Non-Smoker"
}
```

Both endpoints return:

```json
{
  "prediction": 1,
  "probability": 73.4,
  "risk_level": "High",
  "message": "..."
}
```

### `GET /health` — Model status check


## 🚧 Under Construction

The following features are actively being developed and will be available in upcoming releases:

- **AI Health Chatbot** — A conversational chatbot that walks you through your assessment results, answers follow-up health questions, and explains risk factors in plain language
- **Agentic AI Image Diagnostics** — An autonomous AI agent that accepts medical images (X-rays, scans, etc.) and provides diagnostic insights using computer vision models

These features are in progress and will be integrated into the existing SenseCure dashboard once ready.


---

## Disclaimer

SenseCure is for informational and educational purposes only. It does not provide medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional for medical decisions.

---

## License

This project is for academic and personal use.
