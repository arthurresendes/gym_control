from pydantic import BaseModel
from datetime import date

class UpdatePlanoBody(BaseModel):
    plano: int

class UpdatePlano(BaseModel):
    id_aluno: int
    id_plano: int
    data_pag: date
    data_ven: date

    class Config:
        from_attributes = True