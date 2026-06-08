from datetime import date

from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.models.financial import FinancialProfile, Goal, Transaction
from app.models.user import User


def seed_demo_data(db: Session) -> None:
    if db.query(User).filter(User.email == "dheera@fintwin.ai").first():
        return

    user = User(name="Dheera Dyapa", email="dheera@fintwin.ai", hashed_password=hash_password("dheera@123"))
    db.add(user)
    db.flush()
    db.add(
        FinancialProfile(
            user_id=user.id,
            monthly_income=120000,
            monthly_expenses=62000,
            savings=240000,
            emergency_fund=180000,
            loans_debt=450000,
            investments=360000,
            financial_goals="Build 6-month emergency fund, buy a car, fund higher studies.",
        )
    )

    rows = [
        ("income", 120000, "Salary", date(2026, 1, 5), "Monthly salary"),
        ("expense", 22000, "Rent", date(2026, 1, 7), "Apartment rent"),
        ("expense", 9000, "Food", date(2026, 1, 13), "Groceries and dining"),
        ("investment", 15000, "SIP", date(2026, 1, 15), "Index fund SIP"),
        ("loan_emi", 11000, "Education Loan", date(2026, 1, 20), "Loan EMI"),
        ("income", 124000, "Salary", date(2026, 2, 5), "Monthly salary"),
        ("expense", 22500, "Rent", date(2026, 2, 7), "Apartment rent"),
        ("expense", 10500, "Food", date(2026, 2, 13), "Groceries and dining"),
        ("investment", 18000, "SIP", date(2026, 2, 15), "Index fund SIP"),
        ("loan_emi", 11000, "Education Loan", date(2026, 2, 20), "Loan EMI"),
        ("income", 128000, "Salary", date(2026, 3, 5), "Monthly salary"),
        ("expense", 23000, "Rent", date(2026, 3, 7), "Apartment rent"),
        ("expense", 12000, "Travel", date(2026, 3, 12), "Weekend trip"),
        ("investment", 20000, "SIP", date(2026, 3, 15), "Index fund SIP"),
        ("loan_emi", 11000, "Education Loan", date(2026, 3, 20), "Loan EMI"),
    ]
    for type_, amount, category, txn_date, notes in rows:
        db.add(Transaction(user_id=user.id, type=type_, amount=amount, category=category, date=txn_date, notes=notes))

    db.add_all(
        [
            Goal(user_id=user.id, name="Emergency Fund", target_amount=360000, current_amount=180000, target_date=date(2026, 12, 31), priority="high"),
            Goal(user_id=user.id, name="Buy Laptop", target_amount=140000, current_amount=55000, target_date=date(2026, 9, 30), priority="medium"),
            Goal(user_id=user.id, name="Car Down Payment", target_amount=600000, current_amount=120000, target_date=date(2027, 6, 30), priority="medium"),
        ]
    )
    db.commit()

