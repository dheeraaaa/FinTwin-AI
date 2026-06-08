# FinTwin AI – Personal Finance Digital Twin

A full-stack FinTech + DeepTech application that creates a digital twin of a user's financial life. FinTwin AI analyzes income, expenses, savings, debt, goals, and transaction history to generate financial health insights, future savings forecasts, explainable recommendations, and interactive what-if simulations.

---

## Overview

FinTwin AI is designed to help users understand and improve their financial behavior through analytics, forecasting, and simulation. Instead of simply tracking transactions, the platform builds a financial digital twin that models spending patterns, savings habits, debt obligations, and financial goals.

The application combines modern frontend technologies, scalable backend architecture, secure authentication, financial analytics, and interactive visualizations into a complete end-to-end product.

---

## Features

### Authentication & Security

* JWT Authentication
* Secure Password Hashing
* Protected Routes
* User-specific Data Access

### Financial Profile Management

* Monthly Income Tracking
* Expense Management
* Savings Monitoring
* Emergency Fund Tracking
* Investment Tracking
* Debt Management

### Digital Twin Dashboard

* Financial Health Score
* Income vs Expense Analysis
* Savings Overview
* Debt Tracking
* Category-wise Spending Breakdown
* Financial Insights Dashboard

### Goal Planning

* Create Financial Goals
* Set Target Amounts
* Track Goal Progress
* Priority-based Goal Management

### Transaction Management

* Add Transactions
* Delete Transactions
* Categorize Expenses
* Track Income and Investments
* Financial History Analysis

### What-If Simulator

* Simulate Financial Decisions
* Forecast Future Outcomes
* Analyze Savings Impact
* Evaluate Financial Risk

### Explainable AI Recommendations

* Emergency Fund Suggestions
* Expense Optimization Insights
* Goal Contribution Guidance
* Financial Health Improvement Recommendations

---

## Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* Recharts
* React Context API

### Backend

* FastAPI
* Python
* SQLAlchemy
* Pydantic
* JWT Authentication

### Database

* SQLite (Development)
* PostgreSQL Ready (Production)

### Development Tools

* Git & GitHub
* VS Code
* Swagger UI
* Docker Compose

---

## System Architecture

![System Architecture](screenshots/FinTwin_arch.png)

---

## Application Screenshots

### Login Page

![Login Page](screenshots/LoginPage.png)

### Dashboard

![Dashboard](screenshots/Dashboard3.png)

### Profile Management

![Profile Management](screenshots/profile.png)

### Transaction Management

![Transaction Management](screenshots/transactions.png)

### Goal Planning

![Goal Planning](screenshots/goals.png)

### What-If Simulator

![What-If Simulator](screenshots/simulator.png)

---

## Project Architecture

```text
User
  │
  ▼
React Frontend (Vite + Tailwind CSS)
  │
  ▼
FastAPI REST APIs
  │
  ▼
JWT Authentication Layer
  │
  ▼
Financial Analytics Engine
  │
  ▼
SQLAlchemy ORM
  │
  ▼
SQLite / PostgreSQL Database
```

### Frontend Layer

* Authentication Interface
* Dashboard
* Profile Management
* Transactions Module
* Goals Module
* What-If Simulator
* Interactive Charts

### Backend Layer

* REST API Services
* JWT Authentication
* Financial Analytics Engine
* Recommendation Engine
* Forecasting Logic
* Goal Management Services

### Database Layer

* Users
* Financial Profiles
* Transactions
* Goals

---

## Financial Health Score Logic

The Financial Health Score is calculated using multiple financial indicators:

* Savings Rate
* Debt Ratio
* Emergency Fund Coverage
* Goal Progress
* Monthly Cash Flow

Based on the score, users are categorized into:

* Low Risk
* Medium Risk
* High Risk

The score helps users understand their overall financial wellness and identify areas for improvement.

---

## API Endpoints

### Authentication

* POST `/api/auth/signup`
* POST `/api/auth/login`

### Financial Profile

* GET `/api/profile`
* PUT `/api/profile`

### Transactions

* GET `/api/transactions`
* POST `/api/transactions`
* DELETE `/api/transactions/{id}`

### Goals

* GET `/api/goals`
* POST `/api/goals`
* DELETE `/api/goals/{id}`

### Analytics

* GET `/api/analytics/dashboard`
* GET `/api/analytics/health-score`
* GET `/api/analytics/forecast`
* GET `/api/analytics/recommendations`
* POST `/api/analytics/what-if`

---

## Demo Credentials

```text
Email: dheera@fintwin.ai
Password: dheera@123
```

---

## Local Setup

### Backend Setup

```bash
cd backend

python -m venv venv

source venv/bin/activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

Swagger Documentation:

```text
http://127.0.0.1:8000/docs
```

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## Project Highlights

* Full-Stack FinTech Application
* JWT Authentication
* Financial Health Scoring System
* Interactive Analytics Dashboard
* Goal Planning & Tracking
* What-If Financial Simulator
* Explainable AI Recommendations
* REST API Architecture
* Production-Ready Backend Structure
* PostgreSQL-Ready Configuration

---

## Future Enhancements

* Bank Statement Upload
* AI-powered Transaction Categorization
* Credit Risk Prediction
* Investment Portfolio Analysis
* Real-Time Financial Forecasting
* LLM-powered Financial Advisor
* Cloud Deployment (AWS/GCP/Azure)

---

## Learning Outcomes

This project provided hands-on experience in:

* Full Stack Development
* REST API Design
* Authentication & Authorization
* Database Modeling
* Financial Analytics
* Data Visualization
* Software Architecture
* FinTech Product Development
* Backend Development with FastAPI
* Frontend Development with React

---

## Author

Dheera Dyapa

GitHub:
https://github.com/dheeraaaa

LinkedIn:
https://www.linkedin.com/in/dheera-dyapa/

---

## License

This project is developed for educational and portfolio purposes.