from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from routers.api.endpoint.routes_padrao import router
from routers.api.endpoint.routes_auth import router_login

app = FastAPI()

# Incluindo os routers com o prefixo que o Frontend espera
# Isso resolve o erro 404 (Not Found)
app.include_router(router, prefix="/api/v1")
app.include_router(router_login, prefix="/api/v1")

# Configuração de CORS atualizada
app.add_middleware(
    CORSMiddleware,
    # Adicionamos as portas padrão do Vite (5173) e do Live Server se necessário
    allow_origins=[
        "http://localhost:5173", 
        "http://127.0.0.1:5173",
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

if __name__ == "__main__":
    # Rodando o servidor na porta 8000
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)