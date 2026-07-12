import sys
import os
da_pasta_app = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, da_pasta_app)

from datetime import date
from sqlalchemy import select
from models.mensalidade_model import MensalidadeModel
from models.aluno_model import AlunoModel
from models.plano_model import PlanosModel
from core.database import Session
import asyncio

async def atualizar_status() -> None:
    async with Session() as session:
        hoje = date.today()
        print(f"Atualizando status de alunos...\nData de referência: {hoje}")

        resultado = await session.execute(select(MensalidadeModel))
        mensalidades = resultado.scalars().all()
        atualizadas = 0
        for m in mensalidades:
            if m.status == "expulso":
                continue
            novo_status = "inativo" if m.data_ven < hoje else "ativo"
            if m.status != novo_status:
                m.status = novo_status
                atualizadas += 1
        await session.commit()
        print(f"{atualizadas} registro(s) atualizado(s).")

if __name__ == "__main__":
    asyncio.run(atualizar_status())