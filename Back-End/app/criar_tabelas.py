import asyncio
from core.configs import settings
from core.database import engine

from models.funcionario_model import FuncionarioModel
from models.equipamentos_manutencao_model import EquipamentoModel, ManutencaoModel
from models.academia_model import EnderecoAcademiaModel, AcademiaModel
from models.aluno_model import AlunoModel
from models.mensalidade_model import MensalidadeModel
from models.plano_model import PlanosModel

async def create_tables():
    print("Criando tabelas")
    async with engine.begin() as conn:
        await conn.run_sync(settings.DBBaseModel.metadata.drop_all)
        await conn.run_sync(settings.DBBaseModel.metadata.create_all)
    print("Tabelas criadas com sucesso!")

if __name__ == "__main__":
    asyncio.run(create_tables())