from pydantic import BaseModel

class SolicitarRequest(BaseModel):
    email: str

class VerificarCod(BaseModel):
    email: str
    codigo: str