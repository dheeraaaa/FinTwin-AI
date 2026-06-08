# FinTwin AI

FinTwin AI is a FinTech + DeepTech personal finance digital twin platform. It models a user's financial behavior across income, expenses, savings, debt, investments, and goals, then produces financial health scoring, future savings forecasts, what-if simulations, goal planning, and explainable recommendations.

No paid APIs are used. The AI layer is intentionally transparent: rule-based explainable scoring plus simple forecasting logic using Pandas and optional Scikit-learn trend modeling.

## Features

- JWT signup/login with protected dashboard
- Financial profile for income, expenses, savings, emergency fund, debt, investments, and goals
- Transaction management for income, expenses, investments, and loan EMIs
- Financial health score out of 100 with risk level, metric breakdown, and improvement tips
- Digital twin dashboard with income/expense/savings trend, category spending, debt overview, goal progress, and recommendations
- Future savings prediction for 3, 6, and 12 months
- What-if simulator for car purchase, new loan, higher savings, lower expenses, and increased investments
- Goal planner with required monthly savings, time remaining, and progress percentage
- Seed demo user for quick testing

## Tech Stack

Frontend:
- React
- Vite
- Tailwind CSS
- Recharts

Backend:
- Python FastAPI
- SQLAlchemy
- JWT authentication

Database:
- PostgreSQL via Docker Compose for full setup
- SQLite fallback for quick beginner-friendly local demos

AI/ML:
- Pandas
- Scikit-learn linear regression trend when enough transaction history exists
- Rule-based Explainable AI scoring and recommendations

## Architecture

```text
FinTwin-AI/
├── backend/
│   ├── app/
│   │   ├── api/              # FastAPI routes
│   │   ├── core/             # config and JWT/password utilities
│   │   ├── db/               # SQLAlchemy session and seed data
│   │   ├── ml/               # forecasting logic
│   │   ├── models/           # database models
│   │   ├── schemas/          # Pydantic request/response models
│   │   └── services/         # health score, simulator, recommendations
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
├── screenshots/
└── docker-compose.yml
```

## Quick Start

### 1. Start PostgreSQL

```bash
docker compose up -d postgres
```

If you do not have Docker ready, the backend also works with the default SQLite fallback for local demo mode.

### 2. Run Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

Backend runs at:

- API: `http://localhost:8000`
- Swagger docs: `http://localhost:8000/docs`

Demo login:

- Email: `demo@fintwin.ai`
- Password: `password123`

### 3. Run Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs at `http://localhost:5173`.

## API Documentation

Authentication:
- `POST /api/auth/signup`
- `POST /api/auth/login`

Financial profile:
- `GET /api/profile`
- `PUT /api/profile`

Transactions:
- `GET /api/transactions`
- `POST /api/transactions`
- `DELETE /api/transactions/{transaction_id}`

Goals:
- `GET /api/goals`
- `POST /api/goals`
- `DELETE /api/goals/{goal_id}`

Analytics:
- `GET /api/analytics/dashboard`
- `GET /api/analytics/health-score`
- `GET /api/analytics/forecast`
- `GET /api/analytics/recommendations`
- `POST /api/analytics/what-if`

## Financial Health Score

The health score is calculated out of 100 using weighted components:

- Savings rate: 25 points
- Debt-to-income ratio: 20 points
- Emergency fund coverage: 20 points
- Expense ratio: 20 points
- Investment rate: 15 points

Each recommendation includes an explanation so the project feels like an explainable AI system instead of a black-box expense tracker.

## Forecasting Logic

FinTwin groups transaction history by month and computes monthly savings:

```text
monthly savings = income - expenses - investments
```

If there are at least three months of history, the backend attempts a simple Scikit-learn linear regression trend. Otherwise, it falls back to average monthly cash flow. This keeps the model understandable and easy to defend in interviews.

## Screenshots

The `screenshots/` folder contains placeholders. After running locally, add:

- Login page
- Dashboard
- Health score/recommendations
- Simulator output
- Goal planner

## Recruiter Talking Points

- Full-stack app with authentication, protected routes, database models, and API documentation
- FinTech logic beyond CRUD: score, forecast, simulation, and explainability
- DeepTech positioning without paid APIs or hidden black boxes
- Clean architecture that separates UI, API routes, schemas, ML, and finance rules

