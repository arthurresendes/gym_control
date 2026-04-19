from pydantic import BaseModel, EmailStr

class AlunoSchemaBasePost(BaseModel):
    nome: str
    email: EmailStr
    cpf: str
    idade: int
    ja_treinou: bool