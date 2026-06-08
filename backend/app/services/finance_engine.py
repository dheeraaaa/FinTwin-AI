from __future__ import annotations

from datetime import date
from math import ceil

from app.models.financial import FinancialProfile, Goal, Transaction


def safe_ratio(numerator: float, denominator: float) -> float:
    return numerator / denominator if denominator else 0


def monthly_snapshot(profile: FinancialProfile | None, transactions: list[Transaction]) -> dict:
    profile_income = profile.monthly_income if profile else 0
    profile_expenses = profile.monthly_expenses if profile else 0
    profile_investments = profile.investments if profile else 0

    monthly: dict[str, dict[str, float]] = {}
    for transaction in transactions:
        key = transaction.date.strftime("%Y-%m")
        monthly.setdefault(key, {"income": 0, "expenses": 0, "investments": 0, "loan_emi": 0})
        if transaction.type == "income":
            monthly[key]["income"] += transaction.amount
        elif transaction.type in {"expense", "loan_emi"}:
            monthly[key]["expenses"] += transaction.amount
            if transaction.type == "loan_emi":
                monthly[key]["loan_emi"] += transaction.amount
        elif transaction.type == "investment":
            monthly[key]["investments"] += transaction.amount

    if monthly:
        count = len(monthly)
        income = sum(item["income"] for item in monthly.values()) / count
        expenses = sum(item["expenses"] for item in monthly.values()) / count
        investments = sum(item["investments"] for item in monthly.values()) / count
        loan_emi = sum(item["loan_emi"] for item in monthly.values()) / count
    else:
        income = profile_income
        expenses = profile_expenses
        investments = profile_investments
        loan_emi = 0
    monthly_savings = max(income - expenses - investments, 0)

    return {
        "income": round(income, 2),
        "expenses": round(expenses, 2),
        "investments": round(investments, 2),
        "loan_emi": round(loan_emi, 2),
        "monthly_savings": round(monthly_savings, 2),
    }


def calculate_health_score(profile: FinancialProfile | None, transactions: list[Transaction]) -> dict:
    snapshot = monthly_snapshot(profile, transactions)
    income = snapshot["income"]
    expenses = snapshot["expenses"]
    investments = snapshot["investments"]
    loans_debt = profile.loans_debt if profile else 0
    emergency_fund = profile.emergency_fund if profile else 0

    savings_rate = safe_ratio(snapshot["monthly_savings"], income)
    debt_to_income = safe_ratio(loans_debt, income * 12)
    emergency_coverage = safe_ratio(emergency_fund, expenses)
    expense_ratio = safe_ratio(expenses, income)
    investment_rate = safe_ratio(investments, income)

    # Weighted, explainable score. Each component maps a personal-finance rule of thumb to points.
    components = {
        "savings_rate": min(savings_rate / 0.25, 1) * 25,
        "debt_to_income": max(1 - debt_to_income / 0.40, 0) * 20,
        "emergency_fund": min(emergency_coverage / 6, 1) * 20,
        "expense_ratio": max(1 - expense_ratio / 0.80, 0) * 20,
        "investment_rate": min(investment_rate / 0.15, 1) * 15,
    }
    score = round(sum(components.values()))
    risk_level = "Low" if score >= 75 else "Medium" if score >= 50 else "High"

    tips: list[str] = []
    if savings_rate < 0.20:
        tips.append("Increase monthly savings toward at least 20% of income.")
    if debt_to_income > 0.35:
        tips.append("Prioritize debt repayment to bring debt below 35% of annual income.")
    if emergency_coverage < 3:
        tips.append("Build an emergency fund covering at least 3 to 6 months of expenses.")
    if expense_ratio > 0.70:
        tips.append("Review recurring and discretionary expenses to lower the expense ratio.")
    if investment_rate < 0.10:
        tips.append("Allocate a small, consistent share of income toward long-term investments.")

    return {
        "score": score,
        "risk_level": risk_level,
        "metrics": {
            "savings_rate": round(savings_rate * 100, 2),
            "debt_to_income": round(debt_to_income * 100, 2),
            "emergency_fund_months": round(emergency_coverage, 2),
            "expense_ratio": round(expense_ratio * 100, 2),
            "investment_rate": round(investment_rate * 100, 2),
        },
        "component_scores": {key: round(value, 2) for key, value in components.items()},
        "explanation": (
            f"Score {score}/100 combines savings rate, debt load, emergency coverage, "
            "expense control, and investment allocation."
        ),
        "improvement_tips": tips or ["Your financial twin is stable. Keep tracking and rebalance goals monthly."],
    }


def forecast_savings(profile: FinancialProfile | None, transactions: list[Transaction]) -> dict:
    from app.ml.forecasting import predict_future_savings

    return predict_future_savings(profile, transactions)


def category_spending(transactions: list[Transaction]) -> list[dict]:
    totals: dict[str, float] = {}
    for transaction in transactions:
        if transaction.type in {"expense", "loan_emi"}:
            totals[transaction.category] = totals.get(transaction.category, 0) + transaction.amount
    return [{"category": key, "amount": round(value, 2)} for key, value in sorted(totals.items())]


def trend(transactions: list[Transaction]) -> list[dict]:
    buckets: dict[str, dict[str, float]] = {}
    for transaction in transactions:
        key = transaction.date.strftime("%Y-%m")
        buckets.setdefault(key, {"income": 0, "expense": 0, "investment": 0})
        if transaction.type == "income":
            buckets[key]["income"] += transaction.amount
        elif transaction.type in {"expense", "loan_emi"}:
            buckets[key]["expense"] += transaction.amount
        elif transaction.type == "investment":
            buckets[key]["investment"] += transaction.amount
    return [
        {
            "month": month,
            "income": round(values["income"], 2),
            "expense": round(values["expense"], 2),
            "savings": round(max(values["income"] - values["expense"] - values["investment"], 0), 2),
        }
        for month, values in sorted(buckets.items())
    ]


def goal_projection(goal: Goal, monthly_savings: float | None = None) -> dict:
    today = date.today()
    remaining_amount = max(goal.target_amount - goal.current_amount, 0)
    months_remaining = max((goal.target_date.year - today.year) * 12 + goal.target_date.month - today.month, 1)
    required = remaining_amount / months_remaining
    projected_months = ceil(remaining_amount / monthly_savings) if monthly_savings and monthly_savings > 0 else None
    status = "On Track" if monthly_savings and monthly_savings >= required else "Needs Attention"
    if remaining_amount == 0:
        status = "Completed"
    return {
        "required_monthly_savings": round(required, 2),
        "months_remaining": months_remaining,
        "progress_percentage": round(min(goal.current_amount / goal.target_amount, 1) * 100, 2),
        "status": status,
        "projected_months_to_finish": projected_months,
    }


def recommendations(profile: FinancialProfile | None, transactions: list[Transaction], goals: list[Goal]) -> list[dict]:
    health = calculate_health_score(profile, transactions)
    recs = []
    metric = health["metrics"]
    if metric["savings_rate"] < 20:
        recs.append({"title": "Raise your savings rate", "impact": "High", "why": "Savings below 20% slows every future goal."})
    if metric["emergency_fund_months"] < 3:
        recs.append({"title": "Protect your base with an emergency fund", "impact": "High", "why": "Low coverage increases risk when income is interrupted."})
    if metric["debt_to_income"] > 35:
        recs.append({"title": "Reduce debt pressure", "impact": "Medium", "why": "High debt limits borrowing capacity and monthly flexibility."})
    if category_spending(transactions):
        top = max(category_spending(transactions), key=lambda item: item["amount"])
        recs.append({"title": f"Audit {top['category']} spending", "impact": "Medium", "why": "Your digital twin found this as the largest controllable category."})
    if goals and health["score"] >= 65:
        recs.append({"title": "Automate goal contributions", "impact": "Medium", "why": "Your current health can support scheduled progress toward goals."})
    return recs or [{"title": "Keep tracking consistently", "impact": "Low", "why": "More history improves the accuracy of your financial twin."}]


def run_what_if(profile: FinancialProfile | None, transactions: list[Transaction], scenario: str, amount: float, months: int) -> dict:
    baseline = calculate_health_score(profile, transactions)
    snapshot = monthly_snapshot(profile, transactions)
    adjusted = dict(snapshot)
    explanation = ""

    if scenario == "buying_car":
        emi = amount / months
        adjusted["expenses"] += emi
        explanation = f"Buying a car adds an estimated monthly outflow of {emi:.2f} for {months} months."
    elif scenario == "taking_loan":
        emi = amount / months
        adjusted["expenses"] += emi
        explanation = f"New loan creates an estimated EMI of {emi:.2f}, lowering monthly savings."
    elif scenario == "increase_savings":
        adjusted["monthly_savings"] += amount
        explanation = f"Adding {amount:.2f} to savings improves your savings rate immediately."
    elif scenario == "reduce_expenses":
        adjusted["expenses"] = max(adjusted["expenses"] - amount, 0)
        explanation = f"Reducing monthly expenses by {amount:.2f} frees cash flow for goals."
    elif scenario == "increase_investments":
        adjusted["investments"] += amount
        explanation = f"Investing {amount:.2f} more may build wealth but reduces short-term cash savings."

    adjusted["monthly_savings"] = max(adjusted["income"] - adjusted["expenses"] - adjusted["investments"], 0)
    savings_rate = safe_ratio(adjusted["monthly_savings"], adjusted["income"])
    expense_ratio = safe_ratio(adjusted["expenses"], adjusted["income"])
    simulated_score = max(0, min(100, round(baseline["score"] + (savings_rate * 20) - max(expense_ratio - 0.7, 0) * 30)))
    impact = simulated_score - baseline["score"]

    return {
        "scenario": scenario,
        "baseline_score": baseline["score"],
        "simulated_score": simulated_score,
        "health_impact": impact,
        "new_monthly_savings": round(adjusted["monthly_savings"], 2),
        "risk_explanation": explanation,
        "goal_effect": "Goals may improve faster." if impact >= 0 else "Goals may be delayed unless income or savings improves.",
    }
