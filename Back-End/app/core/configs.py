from typing import ClassVar
from pydantic_settings import BaseSettings
from sqlalchemy.ext.declarative import declarative_base
from dotenv import load_dotenv
import os

load_dotenv()

class Settings(BaseSettings):
    API_V1_STR: str = "/api/v1"
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite+aiosqlite:///./gym_control.db")
    DBBaseModel: ClassVar  = declarative_base() # Entender mais sobre
    
    JWT_SECRET: str = os.getenv("JWT") # JSON Web Tokens (JWTs).
    ALGORITHM: str = 'HS256'
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 8 # Token vai durar apenas 8 horas, necessitando de uma entrada manual depois disso
    
    class Config:
        case_sensitive = True

settings : Settings = Settings()