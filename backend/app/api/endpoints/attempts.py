from fastapi import APIRouter

router = APIRouter()


@router.post("")
@router.post("/")
async def submit_attempt(data: dict):
    """Submit an attempt for a question"""
    return {
        "id": f"attempt_{data.get('question_id', 'unknown')}",
        "status": "success",
        "correct": True,
        "feedback": "Great job! Your answer is correct.",
        **data
    }


@router.get("/{attempt_id}")
async def get_attempt(attempt_id: str):
    """Get a specific attempt"""
    return {
        "id": attempt_id,
        "status": "completed",
        "correct": True,
        "feedback": "Your solution was correct."
    }
