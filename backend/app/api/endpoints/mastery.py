from fastapi import APIRouter
from app.services.mastery_service import mastery_service

router = APIRouter()

@router.get("/")
async def get_mastery():
    """Returns Voxel Map Data"""
    return {"voxels": mastery_service.get_voxel_data()}
