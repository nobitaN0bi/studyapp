from fastapi import APIRouter, Depends, Body
from typing import List, Optional
from app.services.social_service import social_service

router = APIRouter()

@router.get("/inbox/{user_id}")
async def get_inbox(user_id: str):
    return social_service.get_user_inbox(user_id)

@router.get("/friends/{user_id}")
async def get_friends(user_id: str):
    return social_service.get_user_friends(user_id)

@router.post("/messages/send")
async def send_message(
    sender_id: str = Body(...),
    recipient_id: Optional[str] = Body(None),
    group_id: Optional[str] = Body(None),
    content: str = Body(""),
    message_type: str = Body("text"),
    asset_id: Optional[str] = Body(None)
):
    return social_service.send_message(
        sender_id=sender_id,
        recipient_id=recipient_id,
        group_id=group_id,
        content=content,
        message_type=message_type,
        asset_id=asset_id
    )

@router.get("/conversations/{conv_id}")
async def get_conversation(conv_id: str):
    return social_service.get_conversation(conv_id)
