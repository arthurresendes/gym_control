from pydantic import BaseModel

class SolicitarRequest(BaseModel):
    email: str
    message: str = ""

class VerificarCod(BaseModel):
    email: str = ""
    codigo: str = ""
    message: str = ""

class NovaSenhaRequest(BaseModel):
    email: str
    codigo: str
    nova_senha: str
    confirmar_senha: str
    message: str = ""