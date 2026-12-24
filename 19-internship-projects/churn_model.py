"""Which phone customers are about to leave?

Trains on one public file and checks on a second file the model has not seen.
Files: churn-bigml-80.csv (2,666 customers) and churn-bigml-20.csv (667 customers).
Run: pip install pandas scikit-learn && python churn_model.py
"""
import json
import sys

import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.tree import DecisionTreeClassifier

folder = sys.argv[1] if len(sys.argv) > 1 else "."


def load(name):
    data = pd.read_csv(f"{folder}/{name}")
    # Charges are the minutes times a fixed price, so they add nothing new.
    # State and area code are left out because the file is too small to learn from them.
    drop = ["Churn", "State", "Area code"] + [c for c in data if "charge" in c]
    x = data.drop(columns=drop)
    for plan in ("International plan", "Voice mail plan"):
        x[plan] = (x[plan] == "Yes").astype(int)
    return x, data["Churn"].astype(int)


x_train, y_train = load("churn-bigml-80.csv")
x_test, y_test = load("churn-bigml-20.csv")

models = {
    "Logistic regression": make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
    "Decision tree": DecisionTreeClassifier(random_state=1),
    "Random forest": RandomForestClassifier(400, random_state=1, n_jobs=-1),
}
for name, model in models.items():
    model.fit(x_train, y_train)
    guess = model.predict(x_test)
    (stay_ok, false_alarm), (missed, caught) = confusion_matrix(y_test, guess)
    print(f"{name}: {accuracy_score(y_test, guess):.1%} right, caught {caught} of {caught + missed} leavers, {false_alarm} false alarms")

risk = models["Random forest"].predict_proba(x_test)[:, 1]
with open("scores.json", "w") as f:
    json.dump([[round(r * 100, 1), int(left)] for r, left in zip(risk, y_test)], f, separators=(",", ":"))
