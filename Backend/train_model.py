"""
Train and save the heart disease prediction model.
Run this script once to generate model.pkl before starting the API.
Usage: python train_model.py
"""

import os
import pandas as pd
import numpy as np
import joblib
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import GroupShuffleSplit
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score, classification_report

RANDOM_STATE = 42
CSV_PATH = os.path.join(os.path.dirname(__file__), "..", "datasets", "heart_attack.csv")
MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.pkl")
TARGET_COL = "target"

def train():
    df = pd.read_csv(CSV_PATH)
    print(f"Dataset shape: {df.shape}")

    X = df.drop(columns=[TARGET_COL])
    y = df[TARGET_COL]

    # Use GroupShuffleSplit to prevent duplicate leakage (same approach as notebook)
    row_signature = pd.util.hash_pandas_object(X, index=False)
    gss = GroupShuffleSplit(n_splits=1, test_size=0.15, random_state=RANDOM_STATE)
    train_idx, test_idx = next(gss.split(X, y, groups=row_signature))

    X_train, X_test = X.iloc[train_idx], X.iloc[test_idx]
    y_train, y_test = y.iloc[train_idx], y.iloc[test_idx]

    print(f"Train: {X_train.shape}, Test: {X_test.shape}")

    # Random Forest pipeline (best performer from notebook)
    pipe = Pipeline([
        ("scaler", StandardScaler()),
        ("model", RandomForestClassifier(
            n_estimators=200,
            max_depth=8,
            min_samples_split=4,
            random_state=RANDOM_STATE,
            n_jobs=-1,
        )),
    ])

    pipe.fit(X_train, y_train)

    y_pred = pipe.predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    print(f"\nTest Accuracy: {acc:.4f}")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, target_names=["No Disease", "Disease"]))

    joblib.dump(pipe, MODEL_PATH)
    print(f"\nModel saved to: {MODEL_PATH}")
    return pipe

if __name__ == "__main__":
    train()
