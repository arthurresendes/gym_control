from sqlalchemy import Column, Integer, String, Boolean
from sqlalchemy.orm import relationship
from core.configs import settings

class FuncionarioModel(settings.DBBaseModel):
    __tablename__ = "funcionario"
    
    id:int = Column(Integer , primary_key=True, autoincrement=True)
    email: str = Column(String(256), nullable=False, unique=True)
    senha: str = Column(String(256), nullable=False)
    tipo_visualizacao: str = Column(String(256), nullable=False)