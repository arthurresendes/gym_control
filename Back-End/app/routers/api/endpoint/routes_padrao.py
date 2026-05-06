from core.configs import settings
from fastapi import APIRouter, status, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from core.deps import get_session,get_current_user
from sqlalchemy import select
from sqlalchemy.orm import selectinload, joinedload, load_only
from models.funcionario_model import FuncionarioModel
from models.mensalidade_model import MensalidadeModel
from models.plano_model import PlanosModel
from models.aluno_model import AlunoModel
from datetime import date
from dateutil.relativedelta import relativedelta
from core.security import gerar_senha_hash
from schemas.funcionario_schema import FuncionarioSchemaBase
from validate_docbr import CPF
from schemas.aluno_schema import AlunoSchemaBasePost

router = APIRouter(prefix=settings.API_V1_STR)

# GET
@router.get("/", status_code=status.HTTP_200_OK, tags=['GET'], summary="Ver name")
async def base_project():
    return {"Name": "Gym-Control"}

@router.get("/see_all_clients", status_code=status.HTTP_200_OK, tags=['GET'], summary="Ver todos alunos")
async def ver_todos_alunos(db: AsyncSession = Depends(get_session), user = Depends(get_current_user)):
    if user:
        query = (select(AlunoModel).options(selectinload(AlunoModel.mensalidades).options(load_only(MensalidadeModel.data_ven),joinedload(MensalidadeModel.plano).load_only(PlanosModel.nome_plano, PlanosModel.preco))))
        result = await db.execute(query)
        alunos = result.scalars().all()
        return alunos

@router.get("/see_employe_specific/{id}",status_code=status.HTTP_200_OK, tags=['GET'], summary="Ver funcionarios especificos")
async def ver_um_funcionario(id: int, db: AsyncSession = Depends(get_session),user = Depends(get_current_user)):
    if user:
        query = select(FuncionarioModel).filter(FuncionarioModel.id == id)
        result = await db.execute(query)
        funcionario = result.scalars().first()
        return funcionario


# POST
@router.post("/register_client", response_model=AlunoSchemaBasePost,status_code=status.HTTP_201_CREATED, tags=['POST'], summary="Cadastrar novo aluno")
async def cadastrar_aluno(aluno: AlunoSchemaBasePost, db: AsyncSession = Depends(get_session), user = Depends(get_current_user)):
    if user.tipo_visualizacao != "admin":
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Sem acesso para cadastrar")
    dados_aluno = aluno.model_dump()
    id_plano_escolhido = dados_aluno.pop('id_plano', None) 
    novo_aluno = AlunoModel(**dados_aluno)
    
    cpf_validator = CPF()
    result_cpf = cpf_validator(novo_aluno.cpf)
    if result_cpf:
        db.add(novo_aluno)
        await db.flush() 
        nova_mensalidade = MensalidadeModel(id_aluno=novo_aluno.id,id_plano=id_plano_escolhido,data_pag=date.today(),data_ven = date.today() + relativedelta(months=1))
        db.add(nova_mensalidade)
        await db.commit()
        await db.refresh(novo_aluno)
        return novo_aluno
    raise HTTPException(status_code=status.HTTP_406_NOT_ACCEPTABLE, detail="CPF invalido")

@router.post("/register_fun",response_model=FuncionarioSchemaBase,status_code=status.HTTP_201_CREATED, tags=['POST'], summary="Cadastrar funcionarios novos(apenas admin)")
async def cadastrar_funcionario(funcionario_novo: FuncionarioSchemaBase,db: AsyncSession = Depends(get_session), user = Depends(get_current_user)):
    if user.tipo_visualizacao != "admin":
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Sem acesso para cadastrar")
    novo_funcionario = FuncionarioModel(
        email=funcionario_novo.email,
        tipo_visualizacao=funcionario_novo.tipo_visualizacao,
        senha=gerar_senha_hash(funcionario_novo.senha)
    )
    db.add(novo_funcionario)
    await db.commit()
    await db.refresh(novo_funcionario)
    return novo_funcionario

# PUT

# PATCH

# DELETE

