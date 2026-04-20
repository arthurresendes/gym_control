from pydantic import BaseModel, EmailStr
from typing import Optional

class AlunoSchemaBasePost(BaseModel):
    nome: str
    email: EmailStr
    cpf: str
    idade: int
    ja_treinou: bool
    id_plano: Optional[int] = None