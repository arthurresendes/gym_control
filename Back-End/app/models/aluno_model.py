from sqlalchemy import Column, Integer, String, Integer,Boolean
from sqlalchemy.orm import relationship
from core.configs import settings

class AlunoModel(settings.DBBaseModel):
    __tablename__ = "aluno"

    id: int = Column(Integer, primary_key=True, autoincrement=True)
    nome: str = Column(String(256), nullable=False)
    cpf: str = Column(String(14), nullable=False, unique=True)
    email: str = Column(String(256), nullable=False, unique=True)
    idade: int = Column(Integer, nullable=False)
    ja_treinou: bool = Column(Boolean)
    
    # O aluno pode ter um histórico de mensalidades
    mensalidades = relationship("MensalidadeModel", back_populates="aluno")