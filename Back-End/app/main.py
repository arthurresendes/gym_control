from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import os
from routers.api.endpoint.routes_padrao import router
from routers.api.endpoint.routes_auth import router_login
from src.atualizar_status_mensalidade import atualizar_status
from contextlib import asynccontextmanager
from fastapi.staticfiles import StaticFiles
from core.database import engine
from core.configs import settings
from criar_tabelas import *

@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(settings.DBBaseModel.metadata.create_all)
    await atualizar_status()
    yield

app = FastAPI(lifespan=lifespan)
app.mount("/src", StaticFiles(directory="src"), name="src")
app.include_router(router)
app.include_router(router_login)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "https://gym-control-umber.vercel.app/"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=int(os.environ.get("PORT", 8000)), reload=False)