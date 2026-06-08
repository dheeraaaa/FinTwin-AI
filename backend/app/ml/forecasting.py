from collections import defaultdict

import pandas as pd

from app.models.financial import FinancialProfile, Transaction


def predict_future_savings(profile: FinancialProfile | None, transactions: list[Transaction]) -> dict:
    monthly = defaultdict(lambda: {"income": 0.0, "expense": 0.0, "investment": 0.0})
    for item in transactions:
        key = item.date.strftime("%Y-%m")
        if item.type == "income":
            monthly[key]["income"] += item.amount
        elif item.type in {"expense", "loan_emi"}:
            monthly[key]["expense"] += item.amount
        elif item.type == "investment":
            monthly[key]["investment"] += item.amount

    rows = []
    for month, values in sorted(monthly.items()):
        rows.append({"month": month, "savings": max(values["income"] - values["expense"] - values["investment"], 0)})

    if rows:
        frame = pd.DataFrame(rows)
        average_monthly_savings = float(frame["savings"].mean())
    else:
        income = profile.monthly_income if profile else 0
        expenses = profile.monthly_expenses if profile else 0
        investments = profile.investments if profile else 0
        average_monthly_savings = max(income - expenses - investments, 0)

    method = "average_cash_flow"
    monthly_prediction = average_monthly_savings

    # With at least three months, fit a tiny linear trend. If sklearn is unavailable, the average fallback remains valid.
    if len(rows) >= 3:
        try:
            from sklearn.linear_model import LinearRegression

            x = [[index] for index in range(len(rows))]
            y = [row["savings"] for row in rows]
            model = LinearRegression().fit(x, y)
            monthly_prediction = max(float(model.predict([[len(rows)]])[0]), 0)
            method = "linear_regression_trend"
        except Exception:
            method = "average_cash_flow"

    return {
        "method": method,
        "average_monthly_savings": round(average_monthly_savings, 2),
        "predictions": {
            "3_months": round(monthly_prediction * 3, 2),
            "6_months": round(monthly_prediction * 6, 2),
            "12_months": round(monthly_prediction * 12, 2),
        },
        "explanation": "Forecast uses historical monthly income minus expenses and investments; a linear trend is used when enough history exists.",
    }

