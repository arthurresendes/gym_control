from typing import ClassVar
from pydantic_settings import BaseSettings
from sqlalchemy.ext.declarative import declarative_base
from dotenv import load_dotenv
import os

load_dotenv()

class Settings(BaseSettings):
    API_V1_STR: str = "/api/v1"
    DATABASE_URL = "mysql+aiomysql://usuario:senha@localhost/meubanco"
    DBBaseModel: ClassVar  = declarative_base()
    
    JWT_SECRET: str = os.getenv("JWT") # JSON Web Tokens (JWTs).
    ALGORITHM: str = 'HS256'
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7
    
    class Config:
        case_sensitive = True # O case sensitive serve para distinguir entre letras maiúsculas e minúsculas, tratando-as como caracteres diferentes
        

settings : Settings = Settings()