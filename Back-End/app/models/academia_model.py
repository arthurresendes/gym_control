from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from core.configs import settings

class AcademiaModel(settings.DBBaseModel):
    __tablename__ = "academia"

    id: int = Column(Integer, primary_key=True, autoincrement=True)
    nome: str = Column(String(256), nullable=False)
    horario: str = Column(String(100), nullable=False)
    
    # Endereço (Relacionamento 1:1 indicado no DER)
    id_endereco: int = Column(Integer, ForeignKey("endereco_academia.id"))
    endereco = relationship("EnderecoAcademiaModel", back_populates="academia", uselist=False)

class EnderecoAcademiaModel(settings.DBBaseModel):
    __tablename__ = "endereco_academia"

    id: int = Column(Integer, primary_key=True, autoincrement=True)
    rua: str = Column(String(256))
    numero: str = Column(String(10))
    cep: str = Column(String(10))
    cidade: str = Column(String(100))
    estado: str = Column(String(2))
    
    academia = relationship("AcademiaModel", back_populates="endereco", uselist=False)