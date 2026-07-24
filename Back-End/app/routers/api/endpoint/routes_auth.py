from core.configs import settings
from fastapi import APIRouter, status, Depends, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession
from core.deps import get_session
from core.auth import autenticar, criar_token_acesso
from fastapi.security import OAuth2PasswordRequestForm
from limitador import limiter

router_login = APIRouter(prefix=f"{settings.API_V1_STR}/funcionario")

@router_login.post("/login",status_code=status.HTTP_200_OK, tags=['POST'], summary="Logar gerando token")
@limiter.limit("5/minute")
async def login(request: Request,form_data: OAuth2PasswordRequestForm = Depends(), db: AsyncSession = Depends(get_session)):
    funcionario = await autenticar(
        email=form_data.username, 
        senha=form_data.password, 
        db=db
    )

    if not funcionario:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Nome ou senha incorretos")

    return {"access_token": criar_token_acesso(sub=str(funcionario.id)),"token_type": "bearer", "tipo_visualizacao": funcionario.tipo_visualizacao}