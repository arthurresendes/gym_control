from pydantic import BaseModel
from typing import Optional

class Suporte(BaseModel):
    id: int
    nome: str
    mensagem: str

class EquipamentoListagem(BaseModel):
    id: int
    nome: str
    status: Optional[str]