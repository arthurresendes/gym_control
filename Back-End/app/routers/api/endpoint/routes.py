from core.configs import settings
from fastapi import APIRouter, status, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from core.deps import get_session
from core.auth import autenticar, criar_token_acesso
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy import select
from sqlalchemy.orm import selectinload, joinedload, load_only
from models.funcionario_model import FuncionarioModel
from models.mensalidade_model import MensalidadeModel
from models.plano_model import PlanosModel
from models.aluno_model import AlunoModel
from datetime import date
from dateutil.relativedelta import relativedelta
from typing import List

from schemas.aluno_schema import AlunoSchemaBasePost

router = APIRouter(prefix=settings.API_V1_STR)

# GET
@router.get("/", status_code=status.HTTP_200_OK, tags=['GET'], summary="Ver name")
async def base_project():
    return {"Name": "Gym-Control"}

@router.get("/see_all_students", status_code=status.HTTP_200_OK, tags=['GET'], summary="Ver todos alunos")
async def ver_todos_funcionarios(db: AsyncSession = Depends(get_session)):
    query = (select(AlunoModel).options(selectinload(AlunoModel.mensalidades).options(load_only(MensalidadeModel.data_ven),joinedload(MensalidadeModel.plano).load_only(PlanosModel.nome_plano, PlanosModel.preco))))
    result = await db.execute(query)
    alunos = result.scalars().all()
    return alunos

@router.get("/see_employe_specific/{id}",status_code=status.HTTP_200_OK, tags=['GET'], summary="Ver funcionarios especificos")
async def ver_um_funcionario(id: int, db: AsyncSession = Depends(get_session)):
    query = select(FuncionarioModel).filter(FuncionarioModel.id == id)
    result = await db.execute(query)
    funcionario = result.scalars().first()
    return funcionario


# POST
@router.post("/login",status_code=status.HTTP_201_CREATED, tags=['POST'], summary="Logar gerando token")
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: AsyncSession = Depends(get_session)):
    funcionario = await autenticar(
        email=form_data.username, 
        senha=form_data.password, 
        db=db
    )

    if not funcionario:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Nome ou senha incorretos")

    return {"access_token": criar_token_acesso(sub=str(funcionario.id)),"token_type": "bearer"}

@router.post("/register_student", response_model=AlunoSchemaBasePost,status_code=status.HTTP_201_CREATED, tags=['POST'], summary="Cadastrar novo aluno")
async def cadastrar_aluno(aluno: AlunoSchemaBasePost, db: AsyncSession = Depends(get_session)):
    dados_aluno = aluno.model_dump()
    id_plano_escolhido = dados_aluno.pop('id_plano', None) 
    novo_aluno = AlunoModel(**dados_aluno)
    db.add(novo_aluno)
    await db.flush() 
    nova_mensalidade = MensalidadeModel(id_aluno=novo_aluno.id,id_plano=id_plano_escolhido,data_pag=date.today(),data_ven = date.today() + relativedelta(months=1))
    db.add(nova_mensalidade)
    await db.commit()
    await db.refresh(novo_aluno)
    return novo_aluno


# PUT

# PATCH

# DELETE

