from fastapi import APIRouter, Query
from typing import Optional
from datetime import datetime

router = APIRouter()

# Mock journal entries
MOCK_JOURNAL = [
    {
        "id": "j1",
        "type": "question",
        "title": "Solved quadratic equation",
        "content": "Learned to use the quadratic formula effectively",
        "subject": "Mathematics",
        "chapter": "Algebra",
        "timestamp": "2026-01-22T15:30:00Z"
    },
    {
        "id": "j2",
        "type": "insight",
        "title": "Understanding Newton's Laws",
        "content": "Connected F=ma to everyday examples",
        "subject": "Physics",
        "chapter": "Mechanics",
        "timestamp": "2026-01-22T14:00:00Z"
    },
    {
        "id": "j3",
        "type": "flashcard_review",
        "title": "Chemistry review session",
        "content": "Reviewed 5 flashcards on chemical bonding",
        "subject": "Chemistry",
        "chapter": "Structure",
        "timestamp": "2026-01-22T10:00:00Z"
    },
]


@router.get("/{user_id}")
async def get_journal(user_id: str, entry_type: Optional[str] = None):
    """Get journal entries for a user"""
    entries = MOCK_JOURNAL
    if entry_type:
        entries = [e for e in entries if e.get("type") == entry_type]
    return entries


@router.post("/{user_id}")
async def create_journal_entry(user_id: str, data: dict):
    """Create a new journal entry"""
    return {
        "id": f"j_{datetime.now().timestamp()}",
        **data,
        "user_id": user_id,
        "timestamp": datetime.now().isoformat()
    }
