from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import api_router
from app.core.config import get_settings
from app.db.seed import seed_demo_data
from app.db.session import Base, SessionLocal, engine


settings = get_settings()
app = FastAPI(
    title=settings.app_name,
    description="FinTech + DeepTech personal finance digital twin API with explainable AI logic.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router)


@app.on_event("startup")
def on_startup() -> None:
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_demo_data(db)
    finally:
        db.close()


@app.get("/")
def root():
    return {"message": "FinTwin AI API is running", "docs": "/docs", "demo_login": "demo@fintwin.ai / password123"}

