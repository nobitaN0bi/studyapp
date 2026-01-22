import uuid
from datetime import datetime
from typing import List, Dict, Any, Optional
from pydantic import BaseModel

class Message(BaseModel):
    id: str
    sender_id: str
    recipient_id: Optional[str] = None # For 1:1
    group_id: Optional[str] = None # For groups
    content: str
    message_type: str = "text" # "text", "asset"
    asset_id: Optional[str] = None # Reference to a shared learning asset
    timestamp: datetime

class Group(BaseModel):
    id: str
    name: str
    members: List[str] # List of user IDs
    created_at: datetime

class SocialService:
    def __init__(self):
        self.messages: List[Message] = []
        self.groups: List[Group] = [
            Group(id="group_1", name="IIT Physics Legends", members=["mock_user_001", "mock_user_002"], created_at=datetime.now()),
            Group(id="group_2", name="Math Wizards", members=["mock_user_001"], created_at=datetime.now())
        ]
        self.friendships: Dict[str, List[str]] = {} # user_id -> list of friend_ids
        
    def get_user_friends(self, user_id: str) -> List[Dict]:
        friend_ids = self.friendships.get(user_id, ["mock_user_002", "mock_user_003"])
        # Mock friend data
        friends = []
        for fid in friend_ids:
            friends.append({
                "id": fid,
                "name": f"Student {fid[-3:]}",
                "status": "Online",
                "avatar": f"https://ui-avatars.com/api/?name=S{fid[-1:]}&background=random"
            })
        return friends

    def get_user_inbox(self, user_id: str) -> List[Dict]:
        """Get list of conversations (last message from each)"""
        # Mock inbox
        return [
            {
                "id": "conv_1",
                "type": "direct",
                "user": {"id": "mock_user_002", "name": "Arjun", "avatar": "https://ui-avatars.com/api/?name=Arjun"},
                "last_message": "Hey, did you solve the rotation problem?",
                "timestamp": "2m ago",
                "unread": True
            },
            {
                "id": "group_1",
                "type": "group",
                "group_name": "IIT Physics Legends",
                "last_message": "Priya: I used the momentum conservation here.",
                "timestamp": "15m ago",
                "unread": False
            }
        ]

    def send_message(self, sender_id: str, recipient_id: str = None, group_id: str = None, content: str = "", message_type: str = "text", asset_id: str = None) -> Message:
        msg = Message(
            id=str(uuid.uuid4()),
            sender_id=sender_id,
            recipient_id=recipient_id,
            group_id=group_id,
            content=content,
            message_type=message_type,
            asset_id=asset_id,
            timestamp=datetime.now()
        )
        self.messages.append(msg)
        return msg

    def get_conversation(self, conv_id: str) -> List[Message]:
        # Filter for the mock conversations
        # For demo, just return last few messages
        return [m for m in self.messages if m.group_id == conv_id or m.recipient_id == conv_id]

social_service = SocialService()
