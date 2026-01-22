from fastapi import APIRouter, Query
from typing import Optional

router = APIRouter()


@router.get("")
@router.get("/")
async def search(q: str = Query(...), type: Optional[str] = None):
    """Search across questions, videos, and concepts"""
    
    # Mock search results
    questions = [
        {"id": "q1", "title": "Solve: x² + 2x + 1 = 0", "subject": "Mathematics", "type": "question"},
        {"id": "q2", "title": "Calculate projectile velocity", "subject": "Physics", "type": "question"},
    ]
    
    videos = [
        {"id": "vid1", "title": "Integration Tricks", "subject": "Mathematics", "duration": "12:45", "type": "video"},
        {"id": "vid2", "title": "Newton's Laws Visualized", "subject": "Physics", "duration": "08:30", "type": "video"},
    ]
    
    concepts = [
        {"id": "c1", "name": "Quadratic Equations", "subject": "Mathematics", "type": "concept"},
        {"id": "c2", "name": "Laws of Motion", "subject": "Physics", "type": "concept"},
    ]
    
    # Filter by type if specified
    if type == "question":
        return {"questions": questions, "videos": [], "concepts": []}
    elif type == "video":
        return {"questions": [], "videos": videos, "concepts": []}
    elif type == "concept":
        return {"questions": [], "videos": [], "concepts": concepts}
    
    return {
        "questions": questions,
        "videos": videos,
        "concepts": concepts,
        "query": q
    }
