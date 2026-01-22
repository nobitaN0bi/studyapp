import random
from typing import List, Dict, Optional
from app.core.models import Question

# Mock Data Storage (In-Memory per session)
class CacheService:
    def __init__(self):
        self._questions: List[Question] = [
            Question(id="q1", title="Integration of log(x)", content="Find the integral of log(x) dx", subject="Mathematics", chapter="Integral Calculus"),
            Question(id="q2", title="Pulley Block System", content="Calculate tension in the string...", subject="Physics", chapter="Laws of Motion"),
            Question(id="q3", title="Hybridization of SF6", content="Determine the hybridization...", subject="Chemistry", chapter="Chemical Bonding"),
        ]
        self._cached_answers: Dict[str, str] = {
            "q1": "Use Integration by Parts with u=ln(x) and dv=dx.",
            "q2": "Draw FBD. T - mg = ma.",
            "q3": "sp3d2 hybridization. Octahedral geometry.",
        }

    async def find_similar_question(self, query: str) -> Optional[Question]:
        """
        Simulate Vector Search Similarity Check.
        Return Question if similarity > 0.9 (Mock logic: exact substring match)
        """
        query_lower = query.lower()
        for q in self._questions:
            if q.title.lower() in query_lower or query_lower in q.title.lower():
                 # simulate cache hit probability for demo
                if random.random() > 0.2: 
                    return q
        return None

    async def get_cached_answer(self, question_id: str) -> Optional[str]:
        return self._cached_answers.get(question_id)

    async def cache_new_question(self, question: Question, answer: str):
        self._questions.append(question)
        self._cached_answers[question.id] = answer

cache_service = CacheService()
