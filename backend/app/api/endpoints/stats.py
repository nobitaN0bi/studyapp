from fastapi import APIRouter

router = APIRouter()


@router.get("/{user_id}")
async def get_user_stats(user_id: str):
    """Get user statistics"""
    return {
        "user": {
            "id": user_id,
            "name": "Demo User",
            "email": "demo@example.com",
            "target_exam": "JEE Advanced 2026"
        },
        "total_flashcards": 24,
        "due_flashcards": 8,
        "journal_entries": 12,
        "concepts_started": 15,
        "average_mastery": 68,
        "streak_days": 7,
        "total_questions_solved": 45,
        "subjects": {
            "Mathematics": {"mastery": 72, "questions": 20},
            "Physics": {"mastery": 65, "questions": 15},
            "Chemistry": {"mastery": 60, "questions": 10}
        }
    }
