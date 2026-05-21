from pydantic import BaseModel, EmailStr
from typing import Optional

class FuncionarioSchemaBase(BaseModel):
    id: Optional[int] = None
    email: EmailStr
    senha: str
    tipo_visualizacao: str

    class Config:
        from_attributes = True

class ListagemFuncionarios(BaseModel):
    email: EmailStr
    tipo_visualizacao: str