from sqlalchemy import Column, Integer, String, Float
from sqlalchemy.orm import relationship
from core.configs import settings

class PlanosModel(settings.DBBaseModel):
    __tablename__ = "planos"

    id: int = Column(Integer, primary_key=True, autoincrement=True)
    nome_plano: str = Column(String(50), nullable=False) # Ex: Basic, Gold
    preco: float = Column(Float, nullable=False)

    # Um plano pode estar em várias mensalidades
    mensalidades = relationship("MensalidadeModel", back_populates="plano")