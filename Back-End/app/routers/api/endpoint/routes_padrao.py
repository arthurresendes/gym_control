from core.configs import settings
from fastapi import APIRouter, status, Depends, HTTPException,UploadFile, File, Request
from sqlalchemy.ext.asyncio import AsyncSession
from core.deps import get_session,get_current_user
from sqlalchemy import select, func, distinct,desc
from sqlalchemy.orm import selectinload, joinedload, load_only
from models.funcionario_model import FuncionarioModel
from models.mensalidade_model import MensalidadeModel
from models.plano_model import PlanosModel
from models.aluno_model import AlunoModel
from models.equipamentos_manutencao_model import EquipamentoModel, ManutencaoModel
from datetime import date,datetime,timedelta
from dateutil.relativedelta import relativedelta
from core.security import gerar_senha_hash
from schemas.funcionario_schema import FuncionarioSchemaBase,ListagemFuncionarios
from sqlalchemy.exc import IntegrityError
from validate_docbr import CPF
from limitador import limiter
from schemas.aluno_schema import AlunoSchemaBasePost,AlunoSchemaBaseResponse,InfoAluno
from schemas.listagem_alunos import AlunoListagem,MensalidadeResumo,PlanoResumo
from schemas.atualizar_mensalidade import UpdatePayment
from schemas.atualizar_status import UpdateStatus
from schemas.esqueci_senha import SolicitarRequest,VerificarCod,NovaSenhaRequest
from schemas.atualizar_aluno import AtualizarAluno
from schemas.atualizar_plano import UpdatePlano,UpdatePlanoBody
from schemas.aparelho import Suporte,EquipamentoListagem
from fastapi_mail import FastMail, MessageSchema, ConnectionConfig, MessageType
from src.envioEmail import enviar_email
import cloudinary.uploader
from core.cloudinary_config import *
import random
import shutil
import os
from dotenv import load_dotenv
load_dotenv()

router = APIRouter(prefix=settings.API_V1_STR)
codigo_email = {}


# GET
@router.get("/", status_code=status.HTTP_200_OK, tags=['GET'], summary="Ver name")
async def base_project():
    return {"Name": "Gym-Control"}

@router.get("/see_all_clients", status_code=status.HTTP_200_OK, tags=['GET'],response_model=list[AlunoListagem], summary="Ver todos alunos")
async def ver_todos_alunos(db: AsyncSession = Depends(get_session), user = Depends(get_current_user)):
    if user:
        query = (select(AlunoModel).options(selectinload(AlunoModel.mensalidades).options(load_only(MensalidadeModel.data_pag,MensalidadeModel.data_ven,MensalidadeModel.status),joinedload(MensalidadeModel.plano).load_only(PlanosModel.nome_plano))))
        result = await db.execute(query)
        alunos = result.scalars().all()
        return alunos

@router.get("/see_all_employes",status_code=status.HTTP_200_OK,response_model=list[ListagemFuncionarios], tags=['GET'], summary="Ver todos funcionarios")
async def ver_todos_funcionarios(db: AsyncSession = Depends(get_session),user = Depends(get_current_user)):
    if user:
        query = select(FuncionarioModel).options(load_only(FuncionarioModel.email,FuncionarioModel.tipo_visualizacao))
        result = await db.execute(query)
        funcionario = result.scalars().all()
        return funcionario

@router.get("/see_employe_specific/{id}",status_code=status.HTTP_200_OK, tags=['GET'], summary="Ver funcionarios especificos")
async def ver_um_funcionario(id: int, db: AsyncSession = Depends(get_session),user = Depends(get_current_user)):
    if user:
        query = select(FuncionarioModel).filter(FuncionarioModel.id == id)
        result = await db.execute(query)
        funcionario = result.scalars().first()
        return funcionario

@router.get("/see_client_specific/{id}", status_code=status.HTTP_200_OK, tags=["GET"], response_model=InfoAluno,summary="Ver aluno especifico")
async def ver_um_aluno(id: int, db: AsyncSession = Depends(get_session), user = Depends(get_current_user)):
    if user:
        query = select(AlunoModel).filter(AlunoModel.id == id)
        result = await db.execute(query)
        aluno = result.scalars().first()
        if not aluno:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"Aluno com id {id} não encontrado")
        return aluno
    else:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Sem autorização")

@router.get("/see_all_equipaments", status_code=status.HTTP_200_OK, tags=['GET'], response_model=list[EquipamentoListagem], summary="Ver todos equipamentos")
async def ver_todos_equipamentos(db: AsyncSession = Depends(get_session), user = Depends(get_current_user)):
    if user:
        subquery_ultima_manutencao = (
            select(
                ManutencaoModel.id_equipamento,
                func.max(ManutencaoModel.id).label("ultimo_id")
            )
            .group_by(ManutencaoModel.id_equipamento)
            .subquery()
        )

        query = (
            select(
                EquipamentoModel.id, 
                EquipamentoModel.nome, 
                ManutencaoModel.status.label("status")
            )
            .join(
                subquery_ultima_manutencao, 
                EquipamentoModel.id == subquery_ultima_manutencao.c.id_equipamento, 
                isouter=True
            )
            .join(
                ManutencaoModel, 
                ManutencaoModel.id == subquery_ultima_manutencao.c.ultimo_id, 
                isouter=True
            )
        )
        result = await db.execute(query)
        equipamentos = result.mappings().all()
        return equipamentos

@router.get("/dashboard_summary", status_code=status.HTTP_200_OK, tags=['GET'], summary="Resumo geral do dashboard")
async def dashboard_summary(db: AsyncSession = Depends(get_session), user=Depends(get_current_user)):
    if user:
        result_alunos = await db.execute(
            select(func.count(distinct(AlunoModel.id)))
            .select_from(AlunoModel)
            .join(MensalidadeModel, AlunoModel.id == MensalidadeModel.id_aluno)
            .where(MensalidadeModel.data_ven >= date.today(),
            MensalidadeModel.status == "ativo")
        )
        total_alunos = result_alunos.scalar()

        query_planos = select(MensalidadeModel.id_plano, func.count(MensalidadeModel.id_plano)).group_by(MensalidadeModel.id_plano)
        result_planos = await db.execute(query_planos)
        counts_raw = result_planos.all()
        nomes_planos = {1: "Gold", 2: "Basic", 3: "Platina"}
        contagem_planos = {nomes_planos.get(row[0], "Outro"): row[1] for row in counts_raw}

        result_equipamentos = await db.execute(select(func.count()).select_from(EquipamentoModel))
        total_equipamentos = result_equipamentos.scalar()

        result_manutencao = await db.execute(
            select(func.count())
            .select_from(ManutencaoModel)
            .where(ManutencaoModel.status.in_(["Manutenção", "Quebrado"]))
        )
        total_manutencao = result_manutencao.scalar()

        return {
            "total_alunos": total_alunos,
            "plano_mais_utilizado": contagem_planos,
            "total_equipamentos": total_equipamentos,
            "equipamentos_problema": total_manutencao,
        }


# POST
@router.post("/register_client", response_model=AlunoSchemaBaseResponse,status_code=status.HTTP_201_CREATED, tags=['POST'], summary="Cadastrar novo aluno")
@limiter.limit("5/minute")
async def cadastrar_aluno(request: Request,aluno: AlunoSchemaBasePost, db: AsyncSession = Depends(get_session), user = Depends(get_current_user)):
    dados_aluno = aluno.model_dump()
    id_plano_escolhido = dados_aluno.pop('id_plano', None) 
    novo_aluno = AlunoModel(**dados_aluno)
    
    cpf_validator = CPF()
    if cpf_validator.validate(novo_aluno.cpf):
        try:
            db.add(novo_aluno)
            await db.flush() 
            nova_mensalidade = MensalidadeModel(id_aluno=novo_aluno.id,id_plano=id_plano_escolhido,data_pag=date.today(),data_ven = date.today() + relativedelta(months=1),status="ativo")
            db.add(nova_mensalidade)
            await db.commit()
            await db.refresh(novo_aluno)
            return novo_aluno
        except IntegrityError as e:
            await db.rollback()
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=f"CPF ou email já cadastrado: {e}")
    else:
        raise HTTPException(status_code=status.HTTP_406_NOT_ACCEPTABLE, detail="CPF invalido")

@router.post("/register_fun",response_model=FuncionarioSchemaBase,status_code=status.HTTP_201_CREATED, tags=['POST'], summary="Cadastrar funcionarios novos(apenas admin)")
@limiter.limit("5/minute")
async def cadastrar_funcionario(request: Request,funcionario_novo: FuncionarioSchemaBase,db: AsyncSession = Depends(get_session), user = Depends(get_current_user)):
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

@router.post("/upload_foto/{tipo}/{id}", status_code=status.HTTP_201_CREATED, tags=["POST"], summary="Upload de foto")
async def upload_foto(tipo: str, id: int, foto: UploadFile = File(...), user=Depends(get_current_user)):
    try:
        conteudo = await foto.read()
        
        resultado = cloudinary.uploader.upload(
            conteudo,
            folder=f"pessoas/{tipo}",
            public_id=str(id),      
            overwrite=True,            
            resource_type="image"
        )
        
        return  {"msg": "Foto salva com sucesso", "caminho": resultado.get("secure_url")}
    except Exception as e:
        return {
            "msg": f"Erro ao fazer upload para o Cloudinary: {str(e)}", 
            "status": "erro"
        }

@router.post("/check_email", status_code=status.HTTP_200_OK, tags=["POST"], summary="Validar email e gerar código")
@limiter.limit("5/minute")
async def verificar_email(request: Request,email: str,db: AsyncSession = Depends(get_session)):
    if email == 'user01.gymcontrol@gmail.com':
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Essa conta não pode trocar de senha")
    query = select(FuncionarioModel).filter(FuncionarioModel.email == email)
    result = await db.execute(query)
    funcionario = result.scalars().first()
    if not funcionario:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="E-mail não cadastrado")
    codigo = str(random.randint(100000,999999))
    expiracao = datetime.now() + timedelta(minutes=10)
    codigo_email[email] = {
        "codigo": codigo,
        "expira_em": expiracao,
        "verificado": False
    }
        
    html = f"""
    <html>
        <body>
            <h5>Olá!</h5>
            <p>Segue código para redefinição de senha no GymControl.</p>
            <br>
            <h2><strong>{codigo}</strong></h2>
            <p>Este código expira em 10 minutos.</p>
        </body>
    </html>
    """
    
    try:
        enviar_email(email, "Código de verificação GymControl", html)
        return {"message": f"Código enviado com sucesso para {email}"}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Falha ao enviar e-mail: {str(e)}"
        )

@router.post("/check_cod", status_code=status.HTTP_200_OK, tags=["POST"], summary="Verificar código enviado por email")
@limiter.limit("10/minute")
async def verificar_codigo(request: Request,dados: VerificarCod, db: AsyncSession = Depends(get_session)):
    query = select(FuncionarioModel).filter(FuncionarioModel.email == dados.email)
    result = await db.execute(query)
    funcionario = result.scalars().first()
    if not funcionario:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Nenhuma solicitação encontrada")
    
    registro = codigo_email[dados.email]
    if datetime.now() > registro["expira_em"]:
        del codigo_email[dados.email]
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Solicite um novo código")
    
    if registro["codigo"] != dados.codigo:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Código incorreto")
    
    registro["verificado"] = True
    return {"message": "Código validado com sucesso"}

@router.post("/alter_password", status_code=status.HTTP_200_OK, tags=["POST"], summary="Validar senha e alterar")
async def alterar_senha(dados: NovaSenhaRequest, db: AsyncSession = Depends(get_session)):
    if dados.email not in codigo_email or not codigo_email[dados.email]["verificado"]:
        raise HTTPException(status_code=403, detail="Ação não autorizada. Verifique o código primeiro.")
    if dados.nova_senha != dados.confirmar_senha:
        raise HTTPException(status_code=403, detail="Senhas incompativeis.")
    query = select(FuncionarioModel).filter(FuncionarioModel.email == dados.email)
    result = await db.execute(query)
    funcionario = result.scalars().first()
    funcionario.senha = gerar_senha_hash(dados.nova_senha)
    await db.commit()
    await db.refresh(funcionario)
    del codigo_email[dados.email]
    return {"message": "Senha atualizada com sucesso!"}

@router.post("/send_email_suport", status_code=status.HTTP_200_OK,tags=["POST"], summary="Enviar e-mail para suporte")
async def enviar_email_suporte(situacao: Suporte,db: AsyncSession = Depends(get_session), user = Depends(get_current_user)):
        
    html = f"""
    <html>
        <body>
            <h5>Olá!</h5>
            <p>Precisamos de suporte no aparelho {situacao.nome}.</p>
            <br>
            <h2><strong>{situacao.mensagem}</strong></h2>
            <p>Responda ou venha assim que possível.</p>
        </body>
    </html>
    """
    
    try:
        enviar_email("suporte.gymcontrol@gmail.com", f"Suporte no aparelho {situacao.nome}", html)
        maquina_suporte = ManutencaoModel(
            status = "Manutenção",
            id_equipamento = situacao.id
        )
        db.add(maquina_suporte)
        await db.commit()
        await db.refresh(maquina_suporte)
        return {"message": f"E-mail enviado para o suporte"}
    except Exception as e:
        print(f"ERRO EMAIL:{type(e).__name__}: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Falha ao enviar e-mail: {str(e)}"
        )
# PUT

# PATCH
@router.patch("/update_date/{id}", status_code=status.HTTP_202_ACCEPTED,response_model=UpdatePayment, tags=["PATCH"], summary="Atualizando pagamento de um aluno")
async def atualizar_pagamaento(id: int ,db: AsyncSession = Depends(get_session)):
    query = select(MensalidadeModel).filter(MensalidadeModel.id_aluno == id)
    result = await db.execute(query)
    aluno = result.scalars().first()
    if aluno:
        aluno.data_pag = date.today()
        aluno.data_ven = date.today() + relativedelta(months=1)
        if aluno.status == "inativo":
            aluno.status = "ativo"
        await db.flush() 
        await db.commit()
        await db.refresh(aluno)
        return aluno
    else:
        raise HTTPException(detail="Aluno não encontrado", status_code=status.HTTP_404_NOT_FOUND)

@router.patch("/update_status/{id}", status_code=status.HTTP_202_ACCEPTED, response_model=UpdateStatus, tags=["PATCH"], summary="Alterando status para expulso")
async def atualizar_status(id: int ,db: AsyncSession = Depends(get_session), user = Depends(get_current_user)):
    query = select(MensalidadeModel).filter(MensalidadeModel.id_aluno == id)
    result = await db.execute(query)
    aluno = result.scalars().first()
    if aluno:
        aluno.status = "expulso"
        await db.flush() 
        await db.commit()
        await db.refresh(aluno)
        return aluno
    else:
        raise HTTPException(detail="Aluno não encontrado", status_code=status.HTTP_404_NOT_FOUND)

@router.patch("/update_plano/{id}", status_code=status.HTTP_202_ACCEPTED, response_model=UpdatePlano, tags=["PATCH"], summary="Alterando plano do aluno")
async def atualizar_status(id: int ,plano: UpdatePlanoBody,db: AsyncSession = Depends(get_session), user = Depends(get_current_user)):
    query = select(MensalidadeModel).filter(MensalidadeModel.id_aluno == id)
    result = await db.execute(query)
    aluno = result.scalars().first()
    if aluno:
        aluno.id_plano = plano.plano
        aluno.data_pag = date.today()
        aluno.data_ven = date.today() + relativedelta(months=1)
        if aluno.status == "inativo":
            aluno.status = "ativo"
        await db.commit()
        await db.refresh(aluno)
        return aluno
    else:
        raise HTTPException(detail="Aluno não encontrado", status_code=status.HTTP_404_NOT_FOUND)

@router.patch("/update_manutencao/{id}", status_code=status.HTTP_202_ACCEPTED, tags=["PATCH"], summary="Atualizando status equipamento")
async def atualizar_manutencao(id: int, db: AsyncSession = Depends(get_session),user = Depends(get_current_user)):
    query = select(ManutencaoModel).filter(ManutencaoModel.id_equipamento == id).order_by(desc(ManutencaoModel.id))
    res = await db.execute(query)
    maquina = res.scalars().first()
    if maquina:
        maquina.status = "Ativo"
        await db.commit()
        await db.refresh(maquina)
        return maquina
    else:
        raise HTTPException(detail="Maquina não encontrada", status_code=status.HTTP_404_NOT_FOUND)

@router.patch("/update_client", status_code=status.HTTP_202_ACCEPTED, summary="Atualizar infos especificas do aluno", tags=["PATCH"])
async def atualizar_aluno(alunoBase: AtualizarAluno,db: AsyncSession= Depends(get_session), user=Depends(get_current_user)):
    query = select(AlunoModel).filter(AlunoModel.id == alunoBase.id)
    res = await db.execute(query)
    aluno = res.scalars().first()
    if not aluno:
            raise HTTPException(detail="Aluno não encontrado", status_code=status.HTTP_404_NOT_FOUND)
    if alunoBase.nome is not None:
        aluno.nome = alunoBase.nome
    if alunoBase.email is not None:
        aluno.email = alunoBase.email
    if alunoBase.idade is not None:
        aluno.idade = alunoBase.idade
    if alunoBase.ja_treinou is not None:
        aluno.ja_treinou = alunoBase.ja_treinou
    await db.commit()
    await db.refresh(aluno)
    return aluno

# DELETE

