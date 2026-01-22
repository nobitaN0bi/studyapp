from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    PROJECT_NAME: str = "JEE Knowledge World"
    API_V1_STR: str = "/api/v1"
    BACKEND_CORS_ORIGINS: List[str] = ["*"]
    
    # Mock Data Configuration
    MOCK_LATENCY_MIN: float = 0.5
    MOCK_LATENCY_MAX: float = 2.0

    class Config:
        case_sensitive = True

settings = Settings()
