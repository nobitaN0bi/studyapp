from fastapi import APIRouter, Query
from typing import Optional

router = APIRouter()

# Mock questions data
MOCK_QUESTIONS = [
    {
        "id": "q1",
        "title": "Solve: x² + 2x + 1 = 0",
        "content": "Find all values of x that satisfy this quadratic equation.",
        "subject": "Mathematics",
        "chapter": "Quadratic Equations",
        "difficulty": "Easy",
        "user_id": "demo_user"
    },
    {
        "id": "q2", 
        "title": "Calculate the velocity of a projectile",
        "content": "A ball is thrown at 45° with initial velocity 20 m/s. Find velocity after 2s.",
        "subject": "Physics",
        "chapter": "Kinematics",
        "difficulty": "Medium",
        "user_id": "demo_user"
    },
    {
        "id": "q3",
        "title": "Explain VSEPR Theory",
        "content": "Describe the VSEPR theory and predict the shape of H2O molecule.",
        "subject": "Chemistry", 
        "chapter": "Chemical Bonding",
        "difficulty": "Hard",
        "user_id": "demo_user"
    }
]


@router.get("")
@router.get("/")
async def get_questions(limit: int = 20, subject: Optional[str] = None):
    """Get list of questions, optionally filtered by subject"""
    questions = MOCK_QUESTIONS
    if subject:
        questions = [q for q in questions if q["subject"].lower() == subject.lower()]
    return questions[:limit]


@router.post("")
@router.post("/")
async def create_question(data: dict):
    """Create a new question"""
    return {
        "id": f"q_{data.get('title', 'new')[:10]}",
        **data,
        "status": "created"
    }


@router.get("/{question_id}")
async def get_question(question_id: str):
    """Get a specific question by ID"""
    for q in MOCK_QUESTIONS:
        if q["id"] == question_id:
            return q
    return MOCK_QUESTIONS[0]


@router.get("/user/{user_id}")
async def get_user_questions(user_id: str):
    """Get questions by user ID"""
    return [q for q in MOCK_QUESTIONS if q.get("user_id") == user_id or user_id == "demo_user"]


@router.post("/{question_id}/hints")
async def create_hint(question_id: str):
    """Generate a hint for a question"""
    return {"content": f"Try breaking down the problem into smaller steps for question {question_id}"}


@router.get("/{question_id}/hints")
async def get_hints(question_id: str):
    """Get all hints for a question"""
    return [
        {"content": "Start by identifying the given information"},
        {"content": "Apply the relevant formula or concept"}
    ]


@router.get("/{question_id}/attempts")
async def get_attempts(question_id: str):
    """Get attempts for a question"""
    return []


@router.post("/{question_id}/solution")
async def create_solution(question_id: str, user_id: str = Query(...)):
    """Generate solution for a question"""
    return {
        "content": f"**Solution for {question_id}**\n\nStep 1: Identify the problem type\nStep 2: Apply the correct formula\nStep 3: Solve and verify",
        "status": "generated"
    }


@router.get("/{question_id}/solution")
async def get_solution(question_id: str):
    """Get existing solution for a question"""
    return {"content": "Solution content here", "status": "exists"}
