from pydantic import BaseModel
from typing import Optional

class AtualizarAluno(BaseModel):
    id: int
    nome: Optional[str] = None
    email: Optional[str] = None
    idade: Optional[int] = None
    ja_treinou: Optional[bool] = None