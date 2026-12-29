from fastapi import APIRouter
from pydantic import BaseModel

from app.core.config import settings


router = APIRouter(
    tags=["Health"]
)


class HealthResponse(BaseModel):
    status: str
    service: str
    version: str


@router.get(
    "/health",
    response_model=HealthResponse
)
def health_check() -> HealthResponse:

    return HealthResponse(
        status="UP",
        service=settings.app_name,
        version=settings.app_version,
    )