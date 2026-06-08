from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models.financial import Goal, Transaction
from app.models.user import User
from app.schemas.financial import WhatIfRequest
from app.services.finance_engine import (
    calculate_health_score,
    category_spending,
    forecast_savings,
    monthly_snapshot,
    recommendations,
    run_what_if,
    trend,
)

router = APIRouter(prefix="/analytics", tags=["Digital Twin Analytics"])


def load_financial_data(db: Session, user: User):
    transactions = db.query(Transaction).filter(Transaction.user_id == user.id).all()
    goals = db.query(Goal).filter(Goal.user_id == user.id).all()
    return transactions, goals


@router.get("/dashboard")
def dashboard(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    transactions, goals = load_financial_data(db, current_user)
    health = calculate_health_score(current_user.profile, transactions)
    snapshot = monthly_snapshot(current_user.profile, transactions)
    return {
        "snapshot": snapshot,
        "health": health,
        "forecast": forecast_savings(current_user.profile, transactions),
        "category_spending": category_spending(transactions),
        "cashflow_trend": trend(transactions),
        "debt_overview": {
            "total_debt": current_user.profile.loans_debt if current_user.profile else 0,
            "monthly_emi": snapshot["loan_emi"],
        },
        "goal_progress": [
            {
                "id": goal.id,
                "name": goal.name,
                "target_amount": goal.target_amount,
                "current_amount": goal.current_amount,
                "progress_percentage": round(min(goal.current_amount / goal.target_amount, 1) * 100, 2),
            }
            for goal in goals
        ],
        "recommendations": recommendations(current_user.profile, transactions, goals),
    }


@router.get("/health-score")
def health_score(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    transactions, _ = load_financial_data(db, current_user)
    return calculate_health_score(current_user.profile, transactions)


@router.get("/forecast")
def forecast(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    transactions, _ = load_financial_data(db, current_user)
    return forecast_savings(current_user.profile, transactions)


@router.get("/recommendations")
def get_recommendations(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    transactions, goals = load_financial_data(db, current_user)
    return recommendations(current_user.profile, transactions, goals)


@router.post("/what-if")
def what_if(payload: WhatIfRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    transactions, _ = load_financial_data(db, current_user)
    return run_what_if(current_user.profile, transactions, payload.scenario, payload.amount, payload.months)

