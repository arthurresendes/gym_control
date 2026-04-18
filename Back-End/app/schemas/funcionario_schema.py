from pydantic import BaseModel, EmailStr
from typing import Optional

class FuncionarioSchemaBase(BaseModel):
    email: EmailStr
    senha: str
    tipo_visualizacao: str