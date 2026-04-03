from typing import AsyncGenerator, Optional
from fastapi import Depends , HTTPException , status
from jose import jwt, JWTError
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from pydantic import BaseModel
from core.database import Session
from core.auth import oauth2_schema
from core.configs import settings
from models.funcionario_model import FuncionarioModel

class TokenData(BaseModel):
    username: Optional[str] = None

async def get_session() -> AsyncGenerator[AsyncSession, None]:
    session: AsyncSession = Session()
    
    try:
        yield session
    finally:
        await session.close()

async def get_current_user(db: AsyncSession = Depends(get_session) , token: str = Depends(oauth2_schema)) -> FuncionarioModel:
    
    credential_exception: HTTPException = HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Não foi possivel autenticar a credencial",
    headers= {"WWW-Authenticate": "Bearer"},
    )
    
    try:
        payload = jwt.decode(
            token,
            settings.JWT_SECRET,
            algorithms=[settings.ALGORITHM],
            options={"verify_aud": False}
        )
        username : str = payload.get("sub")
        if username is None:
            raise credential_exception
        token_data: TokenData = TokenData(username=username)
    except JWTError:
        raise credential_exception
    
    async with db as session:
        query = select(FuncionarioModel).filter(FuncionarioModel.id == int(token_data.username))
        result = await session.execute(query)
        funcionario: FuncionarioModel = result.scalars().unique().one_or_none()
        
        if funcionario is None:
            raise credential_exception
        
        return funcionario
        