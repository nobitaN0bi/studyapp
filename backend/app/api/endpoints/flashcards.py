from fastapi import APIRouter, Query
from typing import Optional

router = APIRouter()

# Mock flashcards
MOCK_FLASHCARDS = [
    {"id": "f1", "front": "What is the formula for integration by parts?", "back": "∫u dv = uv - ∫v du", "due": True, "subject": "Mathematics"},
    {"id": "f2", "front": "State Newton's Second Law", "back": "F = ma (Force equals mass times acceleration)", "due": True, "subject": "Physics"},
    {"id": "f3", "front": "What is the electron configuration of Carbon?", "back": "1s² 2s² 2p²", "due": True, "subject": "Chemistry"},
    {"id": "f4", "front": "What is the quadratic formula?", "back": "x = (-b ± √(b² - 4ac)) / 2a", "due": False, "subject": "Mathematics"},
    {"id": "f5", "front": "Define Ohm's Law", "back": "V = IR (Voltage = Current × Resistance)", "due": True, "subject": "Physics"},
]


@router.get("")
@router.get("/")
async def get_flashcards():
    """Get all flashcards"""
    return MOCK_FLASHCARDS


@router.get("/due/{user_id}")
async def get_due_flashcards(user_id: str):
    """Get flashcards due for review"""
    return [f for f in MOCK_FLASHCARDS if f.get("due", False)]


@router.get("/{user_id}")
async def get_user_flashcards(user_id: str, due_only: bool = Query(False)):
    """Get flashcards for a user"""
    if due_only:
        return [f for f in MOCK_FLASHCARDS if f.get("due", False)]
    return MOCK_FLASHCARDS


@router.post("/{flashcard_id}/review")
async def review_flashcard(flashcard_id: str, remembered: bool = Query(...)):
    """Review a flashcard"""
    return {"success": True, "flashcard_id": flashcard_id, "remembered": remembered}
