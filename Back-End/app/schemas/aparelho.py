from pydantic import BaseModel

class Suporte(BaseModel):
    id: int
    nome: str
    mensagem: str
    status: str

class EquipamentoListagem(BaseModel):
    id: int
    nome: str