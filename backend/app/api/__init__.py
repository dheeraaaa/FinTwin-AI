from fastapi import APIRouter

from app.api import analytics, auth, goals, profile, transactions

api_router = APIRouter(prefix="/api")
api_router.include_router(auth.router)
api_router.include_router(profile.router)
api_router.include_router(transactions.router)
api_router.include_router(goals.router)
api_router.include_router(analytics.router)

