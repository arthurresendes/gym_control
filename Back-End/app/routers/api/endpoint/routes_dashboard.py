from core.configs import settings
from fastapi import APIRouter, status, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from core.deps import get_session, get_current_user
from sqlalchemy import select, func
from models.aluno_model import AlunoModel
from models.mensalidade_model import MensalidadeModel
from models.equipamentos_manutencao_model import EquipamentoModel, ManutencaoModel
from datetime import date

router = APIRouter(prefix=settings.API_V1_STR)


@router.get("/dashboard_summary", status_code=status.HTTP_200_OK, tags=['GET'], summary="Resumo geral do dashboard")
async def dashboard_summary(db: AsyncSession = Depends(get_session), user=Depends(get_current_user)):
    if user:
        # 1. Total de alunos cadastrados
        result_alunos = await db.execute(select(func.count()).select_from(AlunoModel))
        total_alunos = result_alunos.scalar()

        # 2. Alunos com mensalidade vencida (data_ven < hoje)
        result_inadimplentes = await db.execute(
            select(func.count())
            .select_from(MensalidadeModel)
            .where(MensalidadeModel.data_ven < date.today())
        )
        total_inadimplentes = result_inadimplentes.scalar()

        # 3. Total de equipamentos
        result_equipamentos = await db.execute(select(func.count()).select_from(EquipamentoModel))
        total_equipamentos = result_equipamentos.scalar()

        # 4. Equipamentos em manutenção ou quebrados
        result_manutencao = await db.execute(
            select(func.count())
            .select_from(ManutencaoModel)
            .where(ManutencaoModel.status.in_(["Manutenção", "Quebrado"]))
        )
        total_manutencao = result_manutencao.scalar()

        return {
            "total_alunos": total_alunos,
            "alunos_inadimplentes": total_inadimplentes,
            "total_equipamentos": total_equipamentos,
            "equipamentos_problema": total_manutencao,
        }
