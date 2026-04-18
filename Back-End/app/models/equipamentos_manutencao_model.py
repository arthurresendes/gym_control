from sqlalchemy import Column, Integer, String, ForeignKey
from core.configs import settings

class EquipamentoModel(settings.DBBaseModel):
    __tablename__ = "equipamento"

    id: int = Column(Integer, primary_key=True, autoincrement=True)
    nome: str = Column(String(256), nullable=False)
    id_academia: int = Column(Integer, ForeignKey("academia.id"))

class ManutencaoModel(settings.DBBaseModel):
    __tablename__ = "manutencao"

    id: int = Column(Integer, primary_key=True, autoincrement=True)
    status: str = Column(String(100), nullable=False)
    id_equipamento: int = Column(Integer, ForeignKey("equipamento.id"))