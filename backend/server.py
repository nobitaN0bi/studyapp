from __future__ import annotations
"""
JEE Knowledge World - Mock Backend Server
=========================================
Production-ready mock backend for the JEE Learning App.
Implements SSE for streaming "thoughts" and comprehensive mocked endpoints.

Features:
- AgentOrchestrator: Simulates the "Ingress -> Reasoning -> Response" loop
- SSE Streaming: Real-time agent thought streaming
- Mock Data: Generates realistic JEE syllabus data
- FSRS Simulation: Mock spaced repetition data

@backend-developer agent: This follows the patterns from project.md
"""

import asyncio
import json
import random
import logging
import uuid
from datetime import datetime, timedelta
from typing import Optional, List, Dict, Any, AsyncIterator
from enum import Enum

from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sse_starlette.sse import EventSourceResponse
from pydantic import BaseModel

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s [%(levelname)s] %(name)s: %(message)s'
)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="JEE Knowledge World",
    description="AI-powered learning platform for JEE aspirants",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =============================================================================
# Models
# =============================================================================

class AgentStage(str, Enum):
    INGEST = "ingest"
    VISION = "vision"
    RETRIEVAL = "retrieval"
    REASONING = "reasoning"
    ERROR = "error"

class UserMastery(BaseModel):
    subject: str
    chapter: str
    mastery: float # 0.0 to 1.0
    status: str    # locked, unlocked, mastered, decaying

class AgentRequest(BaseModel):
    image_base64: Optional[str] = None
    text: Optional[str] = None
    context: Optional[Dict[str, Any]] = {}

class UserCreate(BaseModel):
    name: str
    email: str
    target_exam: Optional[str] = "JEE Advanced 2025"

class LoginRequest(BaseModel):
    email: str
    password: Optional[str] = None

# =============================================================================
# JEE Syllabus Data
# =============================================================================

JEE_SYLLABUS = {
    "Mathematics": [
        "Sets, Relations & Functions", "Complex Numbers", "Quadratic Equations", 
        "Matrices & Determinants", "Permutations & Combinations", "Binomial Theorem",
        "Sequence & Series", "Limits, Continuity & Differentiability", "Integral Calculus",
        "Differential Equations", "Coordinate Geometry", "Three Dimensional Geometry",
        "Vector Algebra", "Statistics & Probability", "Trigonometry"
    ],
    "Physics": [
        "Units & Dimensions", "Kinematics", "Laws of Motion", "Work, Energy & Power",
        "Rotational Motion", "Gravitation", "Properties of Solids & Fluids",
        "Thermodynamics", "Kinetic Theory of Gases", "Oscillations & Waves",
        "Electrostatics", "Current Electricity", "Magnetic Effects of Current",
        "Electromagnetic Induction", "Optics", "Dual Nature of Matter", "Atoms & Nuclei"
    ],
    "Chemistry": [
        "Some Basic Concepts of Chemistry", "Structure of Atom", "Chemical Bonding",
        "States of Matter", "Thermodynamics", "Equilibrium", "Redox Reactions",
        "Hydrogen", "s-Block Elements", "p-Block Elements", "Organic Chemistry Basics",
        "Hydrocarbons", "Environmental Chemistry", "Solid State", "Solutions",
        "Electrochemistry", "Chemical Kinetics", "Surface Chemistry"
    ]
}

# Mock video and question data
MOCK_VIDEOS = [
    {
        "id": "v1",
        "title": "Integration by Parts - Basic Concept",
        "thumbnail": "https://img.youtube.com/vi/qCLM7F3490M/maxresdefault.jpg",
        "duration": "12:45",
        "subject": "Mathematics",
        "chapter": "Integral Calculus"
    },
    {
        "id": "v2",
        "title": "Laws of Motion - One Shot",
        "thumbnail": "https://img.youtube.com/vi/bX7j-XgG8Y8/maxresdefault.jpg",
        "duration": "45:30",
        "subject": "Physics",
        "chapter": "Laws of Motion"
    },
    {
        "id": "v3",
        "title": "Chemical Bonding - VSEPR Theory",
        "thumbnail": "https://img.youtube.com/vi/abcd1234/maxresdefault.jpg",
        "duration": "18:20",
        "subject": "Chemistry",
        "chapter": "Chemical Bonding"
    },
    {
        "id": "v4",
        "title": "Organic Chemistry - Mechanisms",
        "thumbnail": "https://img.youtube.com/vi/efgh5678/maxresdefault.jpg",
        "duration": "22:15",
        "subject": "Chemistry",
        "chapter": "Organic Chemistry Basics"
    }
]

MOCK_QUESTIONS = [
    {"id": "q1", "title": "Integration of log(x)", "content": "Find the integral of log(x) dx", "subject": "Mathematics", "chapter": "Integral Calculus"},
    {"id": "q2", "title": "Pulley Block System", "content": "Calculate tension in the string...", "subject": "Physics", "chapter": "Laws of Motion"},
    {"id": "q3", "title": "Hybridization of SF6", "content": "Determine the hybridization...", "subject": "Chemistry", "chapter": "Chemical Bonding"},
    {"id": "q4", "title": "Quadratic Formula Proof", "content": "Derive the quadratic formula from ax² + bx + c = 0", "subject": "Mathematics", "chapter": "Quadratic Equations"},
    {"id": "q5", "title": "Projectile Motion", "content": "A ball is thrown at 45°...", "subject": "Physics", "chapter": "Kinematics"},
]

# In-memory storage
USERS_DB: Dict[str, Dict] = {}
CONCEPTS_DB: Dict[str, Dict] = {}
FLASHCARDS_DB: Dict[str, List] = {}

# =============================================================================
# Agent Orchestrator Class (per project.md)
# =============================================================================

class AgentOrchestrator:
    """
    Simulates the "Ingress -> Reasoning -> Response" loop with programmed 
    delays and canned responses to demonstrate the UI's streaming capabilities.
    """
    
    def __init__(self):
        self.thought_templates = {
            AgentStage.INGEST: [
                "Analyzing input structure...",
                "Parsing visual content...",
                "Detecting text and symbols...",
            ],
            AgentStage.VISION: [
                "Identified handwritten equation: {topic}",
                "Detected: {topic} problem type",
                "Recognized mathematical notation",
            ],
            AgentStage.RETRIEVAL: [
                "Searching knowledge base for {concept}...",
                "Found {count} similar solved examples",
                "Retrieved relevant theorems and formulas",
            ],
            AgentStage.REASONING: [
                "Verifying mathematical validity...",
                "Constructing step-by-step solution...",
                "Formulating optimal hint strategy...",
                "Cross-referencing with mastery data...",
            ],
        }
        
        self.response_templates = [
            {
                "type": "hint",
                "content": "This looks like an **Integration by Parts** problem.\n\nRecall the formula:\n$$ \\int u \\, dv = uv - \\int v \\, du $$\n\n**Hint**: Try choosing $$ u = \\ln(x) $$ and $$ dv = x \\, dx $$.",
                "related_concepts": ["Integration by Parts", "Logarithmic Functions"],
                "action": "Calculate du and v first!"
            },
            {
                "type": "hint",
                "content": "This is a **Newton's Laws** problem.\n\nStart by drawing the free-body diagram.\n\n**Key equation**: $$ \\sum F = ma $$",
                "related_concepts": ["Free Body Diagram", "Newton's Second Law"],
                "action": "Identify all forces acting on each body"
            },
            {
                "type": "hint",
                "content": "For **VSEPR Theory**, count the electron pairs.\n\n**Steps**:\n1. Count valence electrons\n2. Determine bond pairs vs lone pairs\n3. Use geometry table",
                "related_concepts": ["VSEPR Theory", "Molecular Geometry"],
                "action": "Count total valence electrons in SF6"
            },
        ]
    
    async def generate_thoughts(self, input_text: str = "") -> AsyncIterator:
        """Generate streaming thought events"""
        topic = self._detect_topic(input_text)
        
        stages = [
            (AgentStage.INGEST, 0.8),
            (AgentStage.VISION, 1.2),
            (AgentStage.RETRIEVAL, 1.0),
            (AgentStage.RETRIEVAL, 0.5),
            (AgentStage.REASONING, 1.5),
            (AgentStage.REASONING, 0.8),
        ]
        
        for stage, delay in stages:
            await asyncio.sleep(delay + random.uniform(0, 0.5))
            content = self._get_thought(stage, topic)
            yield {"stage": stage.value, "content": content}
    
    def get_response(self) -> Dict:
        """Get final response based on detected problem type"""
        return random.choice(self.response_templates)
    
    def _detect_topic(self, text: str) -> str:
        """Detect topic from input text"""
        text_lower = text.lower() if text else ""
        if "integr" in text_lower or "calculus" in text_lower:
            return "Integral Calculus"
        elif "motion" in text_lower or "force" in text_lower:
            return "Laws of Motion"
        elif "bond" in text_lower or "hybridization" in text_lower:
            return "Chemical Bonding"
        return "Mathematical Problem"
    
    def _get_thought(self, stage: AgentStage, topic: str) -> str:
        """Get thought content for a stage"""
        templates = self.thought_templates.get(stage, ["Processing..."])
        template = random.choice(templates)
        return template.format(
            topic=topic,
            concept=topic,
            count=random.randint(2, 5)
        )

# Create orchestrator instance
agent_orchestrator = AgentOrchestrator()

# =============================================================================
# Mock Data Generators
# =============================================================================

def generate_mock_mastery() -> List[Dict]:
    """Generate voxel map data for Knowledge World"""
    data = []
    for subject, chapters in JEE_SYLLABUS.items():
        for idx, chapter in enumerate(chapters):
            rand_val = random.random()
            status = "locked"
            mastery = 0.0
            
            if rand_val > 0.8:
                status = "mastered"
                mastery = 0.8 + random.random() * 0.2
            elif rand_val > 0.6:
                status = "decaying"
                mastery = 0.4 + random.random() * 0.3
            elif rand_val > 0.3:
                status = "unlocked"
                mastery = 0.1 + random.random() * 0.4
            
            data.append({
                "id": f"{subject[:3].lower()}_{idx}",
                "subject": subject,
                "chapter": chapter,
                "mastery": round(mastery, 2),
                "status": status
            })
    return data

def create_mock_user(name: str, email: str, target_exam: str) -> Dict:
    """Create a mock user"""
    user_id = str(uuid.uuid4())
    user = {
        "id": user_id,
        "name": name,
        "email": email,
        "target_exam": target_exam,
        "avatar_color": random.choice(["#FF3000", "#000000", "#666666"]),
        "streak_days": random.randint(1, 30),
        "total_doubts_asked": random.randint(10, 100),
        "total_doubts_solved": random.randint(5, 80),
        "mastery_score": round(random.uniform(0.3, 0.8), 2),
        "created_at": datetime.now().isoformat(),
    }
    USERS_DB[user_id] = user
    return user

# =============================================================================
# Routes
# =============================================================================

@app.get("/")
async def root():
    """Health check and welcome"""
    return {
        "status": "running",
        "app": "JEE Knowledge World",
        "version": "1.0.0",
        "philosophy": "Mastery Over Shortcuts"
    }

@app.get("/health")
async def health_check():
    """Health check endpoint for production monitoring"""
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

# Auth Routes (Mock)
@app.post("/api/v1/auth/login")
async def mock_login(request: LoginRequest):
    """Mock login - returns a token for any email"""
    # Find or create user
    user = None
    for u in USERS_DB.values():
        if u.get("email") == request.email:
            user = u
            break
    
    if not user:
        user = create_mock_user(
            name=request.email.split("@")[0].title(),
            email=request.email,
            target_exam="JEE Advanced 2025"
        )
    
    return {
        "token": f"mock_token_{user['id']}",
        "user": user
    }

# User Routes
@app.post("/api/v1/users")
async def create_user(data: UserCreate):
    """Create a new user"""
    user = create_mock_user(data.name, data.email, data.target_exam or "JEE Advanced 2025")
    return user

@app.get("/api/v1/users/{user_id}")
async def get_user(user_id: str):
    """Get user by ID"""
    if user_id not in USERS_DB:
        # Create demo user if not exists
        user = create_mock_user("Demo User", f"demo_{user_id}@jee.edu", "JEE Advanced 2025")
        user["id"] = user_id
        USERS_DB[user_id] = user
    return USERS_DB[user_id]

@app.get("/api/v1/stats/{user_id}")
async def get_user_stats(user_id: str):
    """Get user statistics"""
    user = USERS_DB.get(user_id) or create_mock_user("Demo", f"demo@jee.edu", "JEE 2025")
    return {
        "user": user,
        "total_flashcards": random.randint(50, 200),
        "due_flashcards": random.randint(5, 30),
        "journal_entries": random.randint(10, 50),
        "concepts_started": random.randint(20, 50),
        "average_mastery": round(random.uniform(40, 75), 1),
    }

# Mastery Routes
@app.get("/api/v1/user/mastery")
async def get_mastery():
    """Returns the Voxel Map data structure"""
    return {"voxels": generate_mock_mastery()}

@app.get("/api/v1/mastery")
async def get_mastery_data():
    """Alias for voxel map data"""
    return {"voxels": generate_mock_mastery()}

# Agent Routes
@app.post("/api/v1/agent/solve")
async def solve_stream(request: Request):
    """
    Agent Reasoning Stream (SSE).
    Streams thoughts from the AgentOrchestrator.
    """
    try:
        data = await request.json()
    except:
        data = {}

    input_text = data.get("text", "") or "integration problem"
    
    async def event_generator():
        # Stream thoughts
        async for thought in agent_orchestrator.generate_thoughts(input_text):
            yield {
                "event": "thought",
                "data": json.dumps(thought)
            }
        
        # Final response
        final_response = agent_orchestrator.get_response()
        yield {
            "event": "result",
            "data": json.dumps(final_response)
        }

    return EventSourceResponse(event_generator())

@app.post("/api/v1/agent/analyze")
async def analyze_stream(request: Request):
    """Analyze image/text and stream thoughts (alias for solve)"""
    return await solve_stream(request)

# Search Route (RAG Simulation)
@app.get("/api/v1/search")
async def search(q: str, type: Optional[str] = None):
    """
    Simulates a Vector Search / RAG system.
    In production, 'q' would be embedded and matched against a vector DB.
    """
    query = q.lower()
    
    # Search Concepts
    matched_concepts = []
    for subject, chapters in JEE_SYLLABUS.items():
        for i, chapter in enumerate(chapters):
            if query in chapter.lower() or query in subject.lower() or chapter.lower() in query:
                matched_concepts.append({
                    "id": f"c_{subject[:2]}_{i}",
                    "name": chapter,
                    "subject": subject,
                    "chapter": chapter
                })
    
    # Search Videos
    matched_videos = [
        v for v in MOCK_VIDEOS 
        if query in v["title"].lower() or query in v["chapter"].lower() or query in v["subject"].lower()
    ]
    if not matched_videos and len(query) > 3:
        matched_videos = [v for v in MOCK_VIDEOS if v["subject"].lower() in query]

    # Search Questions
    matched_questions = [
        q_item for q_item in MOCK_QUESTIONS
        if query in q_item["title"].lower() or query in q_item["content"].lower() or query in q_item["subject"].lower()
    ]

    return {
        "concepts": matched_concepts[:5],
        "videos": matched_videos[:5],
        "questions": matched_questions[:5]
    }

# Concept Routes
@app.post("/api/v1/concepts/seed")
async def seed_concepts():
    """Seed the concepts database"""
    count = 0
    for subject, chapters in JEE_SYLLABUS.items():
        for i, chapter in enumerate(chapters):
            concept_id = f"{subject[:3].lower()}_{i}"
            CONCEPTS_DB[concept_id] = {
                "id": concept_id,
                "name": chapter,
                "subject": subject,
                "chapter": chapter,
                "is_unlocked": random.random() > 0.3,
                "mastery_level": round(random.uniform(0, 100), 1),
                "needs_review": random.random() > 0.7,
            }
            count += 1
    return {"seeded": count}

@app.get("/api/v1/concepts")
async def get_concepts(subject: Optional[str] = None):
    """Get all concepts, optionally filtered by subject"""
    if not CONCEPTS_DB:
        await seed_concepts()
    
    concepts = list(CONCEPTS_DB.values())
    if subject:
        concepts = [c for c in concepts if c["subject"] == subject]
    return concepts

@app.get("/api/v1/concepts/{subject}/map")
async def get_knowledge_map(subject: str, user_id: Optional[str] = None):
    """Get knowledge map for a subject"""
    if not CONCEPTS_DB:
        await seed_concepts()
    
    return [c for c in CONCEPTS_DB.values() if c["subject"] == subject]

# Flashcard Routes
@app.get("/api/v1/flashcards/{user_id}")
async def get_flashcards(user_id: str, due_only: bool = False):
    """Get flashcards for a user"""
    if user_id not in FLASHCARDS_DB:
        # Generate some mock flashcards
        FLASHCARDS_DB[user_id] = [
            {"id": f"fc_{i}", "front": f"What is {concept}?", "back": f"Definition of {concept}...", "due": random.random() > 0.5}
            for i, concept in enumerate(["Integration", "Differentiation", "Vectors", "Thermodynamics", "Chemical Bonding"][:random.randint(2, 5)])
        ]
    
    cards = FLASHCARDS_DB[user_id]
    if due_only:
        cards = [c for c in cards if c.get("due", False)]
    return cards

@app.post("/api/v1/flashcards/{flashcard_id}/review")
async def review_flashcard(flashcard_id: str, remembered: bool):
    """Review a flashcard"""
    return {
        "flashcard_id": flashcard_id,
        "remembered": remembered,
        "next_review": (datetime.now() + timedelta(days=1 if remembered else 0)).isoformat()
    }

# Journal Routes
@app.get("/api/v1/journal/{user_id}")
async def get_journal(user_id: str, entry_type: Optional[str] = None):
    """Get journal entries for a user"""
    return [
        {
            "id": f"j_{i}",
            "type": random.choice(["learning", "insight", "mistake"]),
            "content": f"Today I learned about {topic}...",
            "created_at": (datetime.now() - timedelta(days=i)).isoformat()
        }
        for i, topic in enumerate(["Integration by Parts", "Newton's Laws", "VSEPR Theory"][:3])
    ]

# Question Routes
@app.get("/api/v1/questions")
async def get_questions(limit: int = 20, subject: Optional[str] = None):
    """Get questions"""
    questions = MOCK_QUESTIONS.copy()
    if subject:
        questions = [q for q in questions if q["subject"] == subject]
    return questions[:limit]

@app.get("/api/v1/questions/{question_id}")
async def get_question(question_id: str):
    """Get a specific question"""
    for q in MOCK_QUESTIONS:
        if q["id"] == question_id:
            return q
    raise HTTPException(status_code=404, detail="Question not found")

# =============================================================================
# AsyncIterator type hint (Python 3.9+)
# =============================================================================
from typing import AsyncIterator

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
