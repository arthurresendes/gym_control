from pydantic import BaseModel
from typing import Optional

class FuncionarioSchemaBase(BaseModel):
    id: Optional[int] = None
    nome: str
    senha: str
    tipo_visualizacao: str