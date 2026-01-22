from typing import List, Dict, Optional, AsyncIterator
from pydantic import BaseModel

# --- Domain Models ---

class Video(BaseModel):
    id: str
    title: str
    thumbnail: str
    duration: str
    subject: str
    chapter: str

class Question(BaseModel):
    id: str
    title: str
    content: str
    subject: str
    chapter: str

class AgentThought(BaseModel):
    stage: str
    content: str

class AgentResult(BaseModel):
    type: str = "hint"
    content: str
    related_concepts: List[str] = []
    action: Optional[str] = None

class FeedItem(BaseModel):
    type: str # 'video' | 'question' | 'insight'
    title: str
    content: Optional[str] = None
    thumbnail: Optional[str] = None
    subject: str
    difficulty: str = "Medium"
