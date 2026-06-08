from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models.financial import Goal, Transaction
from app.models.user import User
from app.schemas.financial import GoalBase, GoalRead
from app.services.finance_engine import goal_projection, monthly_snapshot

router = APIRouter(prefix="/goals", tags=["Goals"])


def enrich_goal(goal: Goal, monthly_savings: float) -> dict:
    data = {
        "id": goal.id,
        "name": goal.name,
        "target_amount": goal.target_amount,
        "current_amount": goal.current_amount,
        "target_date": goal.target_date,
        "priority": goal.priority,
    }
    return {**data, **goal_projection(goal, monthly_savings)}


@router.get("", response_model=list[GoalRead])
def list_goals(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    transactions = db.query(Transaction).filter(Transaction.user_id == current_user.id).all()
    monthly_savings = monthly_snapshot(current_user.profile, transactions)["monthly_savings"]
    goals = db.query(Goal).filter(Goal.user_id == current_user.id).order_by(Goal.target_date.asc()).all()
    return [enrich_goal(goal, monthly_savings) for goal in goals]


@router.post("", response_model=GoalRead, status_code=201)
def create_goal(payload: GoalBase, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    goal = Goal(user_id=current_user.id, **payload.model_dump())
    db.add(goal)
    db.commit()
    db.refresh(goal)
    transactions = db.query(Transaction).filter(Transaction.user_id == current_user.id).all()
    return enrich_goal(goal, monthly_snapshot(current_user.profile, transactions)["monthly_savings"])


@router.delete("/{goal_id}", status_code=204)
def delete_goal(goal_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    goal = db.query(Goal).filter(Goal.id == goal_id, Goal.user_id == current_user.id).first()
    if not goal:
        raise HTTPException(status_code=404, detail="Goal not found")
    db.delete(goal)
    db.commit()
    return None
