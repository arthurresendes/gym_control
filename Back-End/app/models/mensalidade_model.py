from sqlalchemy import Column, Integer, ForeignKey, Date, String
from sqlalchemy.orm import relationship
from core.configs import settings

class MensalidadeModel(settings.DBBaseModel):
    __tablename__ = "mensalidade"

    id: int = Column(Integer, primary_key=True, autoincrement=True)
    data_pag: Date = Column(Date, nullable=True)
    data_ven: Date = Column(Date, nullable=False)
    
    # Ligações Diretas
    id_aluno: int = Column(Integer, ForeignKey("aluno.id"), nullable=False)
    id_plano: int = Column(Integer, ForeignKey("planos.id"), nullable=False)
    status = Column(String(256))

    # Relacionamentos para facilitar a busca
    aluno = relationship("AlunoModel", back_populates="mensalidades")
    plano = relationship("PlanosModel", back_populates="mensalidades")