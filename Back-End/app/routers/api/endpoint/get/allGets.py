from core.configs import settings
from fastapi import APIRouter

router = APIRouter(prefix=settings.API_V1_STR)


@router.get("/")
async def base_project():
    return {"Name": "Gym-Project"}