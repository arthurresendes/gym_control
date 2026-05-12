from pydantic import BaseModel
from datetime import date

class UpdatePayment(BaseModel):
    id_aluno: int
    data_pag: date
    data_ven: date