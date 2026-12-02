"""
SenseCure Heart Disease Prediction API
Run: uvicorn main:app --reload --port 8000
"""

import os
import joblib
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.pkl")
HYPERTENSION_MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "Frontend", "src", "assets", "hypertension_prediction_model.pkl")

app = FastAPI(title="SenseCure Health API", version="1.0.0")

# Allow requests from the Vite dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load models once at startup
try:
    model = joblib.load(MODEL_PATH)
except FileNotFoundError:
    model = None

try:
    hypertension_model = joblib.load(HYPERTENSION_MODEL_PATH)
except FileNotFoundError:
    hypertension_model = None


class HeartInput(BaseModel):
    age: float = Field(..., ge=18, le=100, description="Age in years")
    sex: int = Field(..., ge=0, le=1, description="0=Female, 1=Male")
    cp: int = Field(..., ge=0, le=3, description="Chest pain type (0-3)")
    trestbps: float = Field(..., ge=70, le=250, description="Resting blood pressure (mm Hg)")
    chol: float = Field(..., ge=80, le=600, description="Serum cholesterol (mg/dl)")
    fbs: int = Field(..., ge=0, le=1, description="Fasting blood sugar >120 mg/dl (0=No, 1=Yes)")
    restecg: int = Field(..., ge=0, le=2, description="Resting ECG results (0-2)")
    thalach: float = Field(..., ge=50, le=250, description="Maximum heart rate achieved")
    exang: int = Field(..., ge=0, le=1, description="Exercise induced angina (0=No, 1=Yes)")
    oldpeak: float = Field(..., ge=0.0, le=10.0, description="ST depression induced by exercise")
    slope: int = Field(..., ge=0, le=2, description="Slope of peak exercise ST segment (0-2)")
    ca: int = Field(..., ge=0, le=4, description="Number of major vessels (0-4)")
    thal: int = Field(..., ge=0, le=3, description="Thalassemia (0-3)")


class PredictionResult(BaseModel):
    prediction: int
    probability: float
    risk_level: str
    message: str


@app.get("/")
def root():
    return {"status": "ok", "message": "SenseCure Heart Disease API is running"}


@app.get("/health")
def health():
    return {
        "heart_model_loaded": model is not None,
        "hypertension_model_loaded": hypertension_model is not None,
    }


@app.post("/predict", response_model=PredictionResult)
def predict(data: HeartInput):
    if model is None:
        raise HTTPException(
            status_code=503,
            detail="Model not loaded. Run train_model.py first.",
        )

    features = np.array([[
        data.age, data.sex, data.cp, data.trestbps, data.chol,
        data.fbs, data.restecg, data.thalach, data.exang, data.oldpeak,
        data.slope, data.ca, data.thal,
    ]])

    prediction = int(model.predict(features)[0])
    probability = float(model.predict_proba(features)[0][1])  # probability of disease

    if probability < 0.3:
        risk_level = "Low"
        message = "Your indicators suggest a lower risk of heart disease. Maintain a healthy lifestyle."
    elif probability < 0.6:
        risk_level = "Moderate"
        message = "Some elevated risk indicators detected. Consider discussing these results with a healthcare professional."
    else:
        risk_level = "High"
        message = "Several elevated risk indicators detected. We strongly recommend consulting a qualified healthcare professional."

    return PredictionResult(
        prediction=prediction,
        probability=round(probability * 100, 1),
        risk_level=risk_level,
        message=message,
    )


class HypertensionInput(BaseModel):
    Age: float = Field(..., ge=18, le=84, description="Age in years")
    Salt_Intake: float = Field(..., ge=2.5, le=16.4, description="Daily salt intake in grams")
    Stress_Score: int = Field(..., ge=0, le=10, description="Self-rated stress level 0-10")
    BP_History: str = Field(..., description="Normal | Prehypertension | Hypertension")
    Sleep_Duration: float = Field(..., ge=1.5, le=11.4, description="Average sleep hours per night")
    BMI: float = Field(..., ge=11.9, le=41.9, description="Body Mass Index")
    Medication: str = Field(..., description="None | ACE Inhibitor | Beta Blocker | Diuretic | Other")
    Family_History: str = Field(..., description="Yes | No")
    Exercise_Level: str = Field(..., description="Low | Moderate | High")
    Smoking_Status: str = Field(..., description="Non-Smoker | Smoker")


@app.post("/predict-hypertension", response_model=PredictionResult)
def predict_hypertension(data: HypertensionInput):
    if hypertension_model is None:
        raise HTTPException(
            status_code=503,
            detail="Hypertension model not loaded. Run hypertension.ipynb first to train and save the model.",
        )

    import pandas as pd
    input_df = pd.DataFrame([{
        "Age": data.Age,
        "Salt_Intake": data.Salt_Intake,
        "Stress_Score": data.Stress_Score,
        "BP_History": data.BP_History,
        "Sleep_Duration": data.Sleep_Duration,
        "BMI": data.BMI,
        "Medication": data.Medication,
        "Family_History": data.Family_History,
        "Exercise_Level": data.Exercise_Level,
        "Smoking_Status": data.Smoking_Status,
    }])

    prediction = int(hypertension_model.predict(input_df)[0])
    probability = float(hypertension_model.predict_proba(input_df)[0][1])

    if probability < 0.35:
        risk_level = "Low"
        message = "Your indicators suggest a lower risk of hypertension. Maintain a healthy lifestyle with regular exercise and a balanced diet."
    elif probability < 0.65:
        risk_level = "Moderate"
        message = "Some elevated risk indicators detected. Consider monitoring your blood pressure regularly and discussing these results with a healthcare professional."
    else:
        risk_level = "High"
        message = "Several elevated risk indicators detected. We strongly recommend consulting a qualified healthcare professional for a proper blood pressure evaluation."

    return PredictionResult(
        prediction=prediction,
        probability=round(probability * 100, 1),
        risk_level=risk_level,
        message=message,
    )
