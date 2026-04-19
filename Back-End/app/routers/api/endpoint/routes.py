from core.configs import settings
from fastapi import APIRouter, status, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from core.deps import get_session
from core.auth import autenticar, criar_token_acesso
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy import select
from models.funcionario_model import FuncionarioModel
from models.mensalidade_model import MensalidadeModel
from models.plano_model import PlanosModel
from models.aluno_model import AlunoModel
from typing import List

from schemas.aluno_schema import AlunoSchemaBasePost

router = APIRouter(prefix=settings.API_V1_STR)

# GET
@router.get("/", status_code=status.HTTP_200_OK, tags=['GET'], summary="Ver name")
async def base_project():
    return {"Name": "Gym-Control"}

@router.get("/see_all_students", status_code=status.HTTP_200_OK, tags=['GET'], summary="Ver todos alunos")
async def ver_todos_funcionarios(db: AsyncSession = Depends(get_session)):
    query = select(AlunoModel)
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
    novo_aluno = AlunoModel(**aluno.model_dump()) # Transforma o pydantic em objeto dict
    db.add(novo_aluno)
    await db.commit()
    await db.refresh(novo_aluno)
    return novo_aluno


# PUT

# PATCH

# DELETE

