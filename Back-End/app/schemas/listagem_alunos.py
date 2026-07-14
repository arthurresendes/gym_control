from pydantic import BaseModel,ConfigDict
from datetime import date

class PlanoResumo(BaseModel):
    nome_plano: str

class MensalidadeResumo(BaseModel):
    data_pag: date
    data_ven: date
    status: str
    plano: PlanoResumo

class AlunoListagem(BaseModel):
    id: int
    nome: str
    email: str
    cpf: str
    idade: int
    ja_treinou: bool
    mensalidades: list[MensalidadeResumo]

    model_config = ConfigDict(from_attributes=True)