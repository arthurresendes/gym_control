from pydantic import BaseModel, EmailStr,field_validator
import re
from typing import Optional

class AlunoSchemaBasePost(BaseModel):
    nome: str
    email: EmailStr
    cpf: str
    idade: int
    ja_treinou: bool
    id_plano: int
    
    @field_validator('cpf')
    @classmethod
    def limpar_cpf(cls, v: str) -> str:
        cpf_limpo = re.sub(r'\D', '', v)
        return f"{cpf_limpo[:3]}.{cpf_limpo[3:6]}.{cpf_limpo[6:9]}-{cpf_limpo[9:]}"

class AlunoSchemaBaseResponse(BaseModel):
    id: int
    nome: str
    email: str
    cpf: str
    idade: int
    ja_treinou: bool

    class Config:
        from_attributes = True

class InfoAluno(BaseModel):
    id: int
    nome: str
    email: str
    idade: int
    ja_treinou: bool