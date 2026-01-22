from fastapi import APIRouter
from app.api.endpoints import (
    feed, agent, mastery, users, social,
    questions, concepts, flashcards, stats, search, journal, attempts
)

api_router = APIRouter()

# Core endpoints
api_router.include_router(feed.router, prefix="/feed", tags=["feed"])
api_router.include_router(agent.router, prefix="/agent", tags=["agent"])
api_router.include_router(mastery.router, prefix="/mastery", tags=["mastery"])
api_router.include_router(mastery.router, prefix="/user/mastery", tags=["mastery_legacy"])

# User & Auth endpoints
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(users.router, prefix="/auth", tags=["auth"])

# Content endpoints
api_router.include_router(questions.router, prefix="/questions", tags=["questions"])
api_router.include_router(concepts.router, prefix="/concepts", tags=["concepts"])
api_router.include_router(flashcards.router, prefix="/flashcards", tags=["flashcards"])

# Learning endpoints
api_router.include_router(stats.router, prefix="/stats", tags=["stats"])
api_router.include_router(search.router, prefix="/search", tags=["search"])
api_router.include_router(journal.router, prefix="/journal", tags=["journal"])
api_router.include_router(attempts.router, prefix="/attempts", tags=["attempts"])

# Social endpoints
api_router.include_router(social.router, prefix="/social", tags=["social"])
