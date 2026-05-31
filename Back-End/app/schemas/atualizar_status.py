from pydantic import BaseModel

class UpdateStatus(BaseModel):
    id_aluno: int
    status: str