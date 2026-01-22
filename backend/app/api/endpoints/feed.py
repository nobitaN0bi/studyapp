from fastapi import APIRouter
from app.services.feed_service import feed_service

router = APIRouter()

@router.get("")
async def get_feed():
    """
    Get the 'Grand Scheme' feed tailored to the user.
    """
    return feed_service.get_feed_items()
