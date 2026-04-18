from core.configs import settings
from fastapi import APIRouter, status, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from core.deps import get_session, get_current_user
from models.funcionario_model import FuncionarioModel
from schemas.funcionario_schema import FuncionarioSchemaBase
from sqlalchemy.future import select
from core.auth import autenticar, criar_token_acesso
from fastapi.security import OAuth2PasswordRequestForm

router = APIRouter(prefix=settings.API_V1_STR)

# GET
@router.get("/")
async def base_project():
    return {"Name": "Gym-Project"}


# POST
@router.post("/login")
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: AsyncSession = Depends(get_session)):
    funcionario = await autenticar(
        email=form_data.username, 
        senha=form_data.password, 
        db=db
    )

    if not funcionario:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Nome ou senha incorretos")

    return {"access_token": criar_token_acesso(sub=str(funcionario.id)),"token_type": "bearer"}

# PUT

# PATCH

# DELETE

