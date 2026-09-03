from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.asyncio import create_async_engine, AsyncEngine,AsyncSession
from core.configs import settings

engine: AsyncEngine = create_async_engine(settings.DATABASE_URL, 
    pool_pre_ping=True,
    pool_recycle=1800)

Session = sessionmaker(
    autocommit=False,
    autoflush=False,
    expire_on_commit=False,
    class_=AsyncSession,
    bind=engine
)