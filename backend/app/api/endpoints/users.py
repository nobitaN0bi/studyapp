from fastapi import APIRouter, Body
from app.services.user_service import user_service

router = APIRouter()

@router.post("/login")
async def login(email: str = Body(..., embed=True)):
    return user_service.login(email)

@router.get("/{user_id}")
async def get_profile(user_id: str):
    return user_service.get_or_create_user(user_id)
