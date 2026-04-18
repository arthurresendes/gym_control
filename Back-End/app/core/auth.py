from pytz import timezone
from typing import Optional
from datetime import datetime, timedelta
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession
from jose import jwt
from models.funcionario_model import FuncionarioModel
from core.configs import settings
from core.security import verificar_senha

oauth2_schema = OAuth2PasswordBearer(
    tokenUrl=f"{settings.API_V1_STR}/funcionario/login"
)

async def autenticar(email: str , senha: str, db: AsyncSession) -> Optional[FuncionarioModel]:
    async with db as session:
        query = select(FuncionarioModel).filter(FuncionarioModel.email == email)
        result = await session.execute(query)
        funcionario: FuncionarioModel = result.scalars().unique().one_or_none()
        
        if not funcionario:
            return None
        
        if not verificar_senha(senha, funcionario.senha):
            return None
        
        return funcionario

def _criar_token(tipo_token: str, tempo_vida: timedelta, sub: str) -> str:
    # https://datatracker.ietf.org/doc/html/rfc7519#section-4.1.3
    payload = {}
    sp = timezone("America/Sao_Paulo")
    expira = datetime.now(tz=sp) + tempo_vida
    payload["type"] = tipo_token
    payload["exp"] = expira
    payload['iat'] = datetime.now(tz=sp)
    payload["sub"] = str(sub) # Ver sobre esse sub
    return jwt.encode(payload,settings.JWT_SECRET, algorithm=settings.ALGORITHM)

def criar_token_acesso(sub:str) -> str:
    #https://jwp.aio
    return _criar_token(
        tempo_vida=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES),
        tipo_token='access_token',
        sub=sub
    )