from datetime import date

from pydantic import BaseModel, Field


class FinancialProfileBase(BaseModel):
    monthly_income: float = Field(ge=0)
    monthly_expenses: float = Field(ge=0)
    savings: float = Field(ge=0)
    emergency_fund: float = Field(ge=0)
    loans_debt: float = Field(ge=0)
    investments: float = Field(ge=0)
    financial_goals: str = ""


class FinancialProfileRead(FinancialProfileBase):
    id: int

    model_config = {"from_attributes": True}


class TransactionBase(BaseModel):
    type: str = Field(pattern="^(income|expense|investment|loan_emi)$")
    amount: float = Field(gt=0)
    category: str = Field(min_length=2, max_length=80)
    date: date
    notes: str = ""


class TransactionRead(TransactionBase):
    id: int

    model_config = {"from_attributes": True}


class GoalBase(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    target_amount: float = Field(gt=0)
    current_amount: float = Field(ge=0)
    target_date: date
    priority: str = Field(default="medium", pattern="^(low|medium|high)$")


class GoalRead(GoalBase):
    id: int
    required_monthly_savings: float
    months_remaining: int
    progress_percentage: float
    status: str

    model_config = {"from_attributes": True}


class WhatIfRequest(BaseModel):
    scenario: str = Field(pattern="^(buying_car|taking_loan|increase_savings|reduce_expenses|increase_investments)$")
    amount: float = Field(gt=0)
    months: int = Field(default=12, ge=1, le=360)

