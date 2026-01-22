import uuid
import random
from datetime import datetime
from typing import Dict, Any, Optional

# Mock In-Memory DB
USERS_DB: Dict[str, Dict] = {}

class UserService:
    def get_or_create_user(self, user_id: str, email: str = "demo@jee.edu") -> Dict[str, Any]:
        if user_id not in USERS_DB:
             USERS_DB[user_id] = {
                "id": user_id,
                "name": email.split("@")[0].title(),
                "email": email,
                "target_exam": "JEE Advanced 2025",
                "avatar_color": random.choice(["#FF3000", "#000000", "#666666"]),
                "streak_days": random.randint(1, 45),
                "total_doubts_asked": random.randint(10, 100),
                "mastery_score": round(random.uniform(0.3, 0.8), 2),
            }
        return USERS_DB[user_id]

    def login(self, email: str) -> Dict[str, Any]:
        # Mock login: find by email or create new
        for u in USERS_DB.values():
            if u["email"] == email:
                return {"token": f"mock_token_{u['id']}", "user": u}
        
        # Create new
        new_id = str(uuid.uuid4())
        user = self.get_or_create_user(new_id, email)
        return {"token": f"mock_token_{new_id}", "user": user}

user_service = UserService()
