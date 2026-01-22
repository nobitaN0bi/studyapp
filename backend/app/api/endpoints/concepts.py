from fastapi import APIRouter
from typing import Optional

router = APIRouter()

# Mock concepts for knowledge map
MOCK_CONCEPTS = [
    {"id": "c1", "name": "Quadratic Equations", "subject": "Mathematics", "chapter": "Algebra", "mastery": 0.75},
    {"id": "c2", "name": "Integration", "subject": "Mathematics", "chapter": "Calculus", "mastery": 0.60},
    {"id": "c3", "name": "Differentiation", "subject": "Mathematics", "chapter": "Calculus", "mastery": 0.85},
    {"id": "c4", "name": "Laws of Motion", "subject": "Physics", "chapter": "Mechanics", "mastery": 0.70},
    {"id": "c5", "name": "Thermodynamics", "subject": "Physics", "chapter": "Heat", "mastery": 0.45},
    {"id": "c6", "name": "Electrostatics", "subject": "Physics", "chapter": "Electricity", "mastery": 0.55},
    {"id": "c7", "name": "Chemical Bonding", "subject": "Chemistry", "chapter": "Structure", "mastery": 0.80},
    {"id": "c8", "name": "Organic Reactions", "subject": "Chemistry", "chapter": "Organic", "mastery": 0.40},
    {"id": "c9", "name": "Equilibrium", "subject": "Chemistry", "chapter": "Physical", "mastery": 0.65},
]

MOCK_VOXEL_MAP = [
    {"id": "v1", "x": 0, "y": 0, "z": 0, "subject": "Mathematics", "topic": "Quadratic Equations", "mastery": 0.75, "color": "#FF6B6B"},
    {"id": "v2", "x": 1, "y": 0, "z": 0, "subject": "Mathematics", "topic": "Integration", "mastery": 0.60, "color": "#4ECDC4"},
    {"id": "v3", "x": 2, "y": 0, "z": 0, "subject": "Mathematics", "topic": "Differentiation", "mastery": 0.85, "color": "#45B7D1"},
    {"id": "v4", "x": 0, "y": 1, "z": 0, "subject": "Physics", "topic": "Laws of Motion", "mastery": 0.70, "color": "#96CEB4"},
    {"id": "v5", "x": 1, "y": 1, "z": 0, "subject": "Physics", "topic": "Thermodynamics", "mastery": 0.45, "color": "#FFEAA7"},
    {"id": "v6", "x": 2, "y": 1, "z": 0, "subject": "Physics", "topic": "Electrostatics", "mastery": 0.55, "color": "#DDA0DD"},
    {"id": "v7", "x": 0, "y": 2, "z": 0, "subject": "Chemistry", "topic": "Chemical Bonding", "mastery": 0.80, "color": "#98D8C8"},
    {"id": "v8", "x": 1, "y": 2, "z": 0, "subject": "Chemistry", "topic": "Organic Reactions", "mastery": 0.40, "color": "#F7DC6F"},
    {"id": "v9", "x": 2, "y": 2, "z": 0, "subject": "Chemistry", "topic": "Equilibrium", "mastery": 0.65, "color": "#BB8FCE"},
]


@router.get("")
@router.get("/")
async def get_concepts(subject: Optional[str] = None):
    """Get all concepts, optionally filtered by subject"""
    concepts = MOCK_CONCEPTS
    if subject:
        concepts = [c for c in concepts if c["subject"].lower() == subject.lower()]
    return concepts


@router.post("/seed")
async def seed_concepts():
    """Seed initial concepts data"""
    return {"success": True, "message": "Concepts seeded successfully", "count": len(MOCK_CONCEPTS)}


@router.get("/{subject}/map")
async def get_knowledge_map(subject: str, user_id: Optional[str] = None):
    """Get knowledge map voxels for a subject"""
    voxels = [v for v in MOCK_VOXEL_MAP if v["subject"].lower() == subject.lower()]
    return voxels
