<img width="8191" height="4594" alt="Academia Management-2026-05-02-163453" src="https://github.com/user-attachments/assets/f9b819ca-a5fa-4af0-825a-f3e22f501de0" /># 🏋️‍♂️ GymControl - Sistema de Gestão de Academias

O **GymControl** é uma solução Full Stack robusta desenvolvida para otimizar a administração de unidades fitness. O sistema integra um Back-end de alta performance construído com **FastAPI** e um Front-end dinâmico em **React**, permitindo o controle total sobre funcionários, alunos, planos e seus devidos aparelhos.

---

## 🎯 Objetivo do Projeto

Oferecer uma plataforma centralizada para gestores de academia que necessitam de:

* **Autenticação Segura**: Sistema de login baseado em OAuth2 e JWT (JSON Web Tokens).
* **Gestão de Membros**: Controle completo de alunos, situações cadastrais e idades.
* **Administração Financeira**: Vinculação de mensalidades a planos (Basic, Gold, Platinum).
* **Controle de Ativos**: Monitoramento de equipamentos e status de manutenção por unidade.
* **Dashboards**: Visualização de dashboards dinâmicos para o seu negócio.

---

## ✨ Funcionalidades

### 👥 Gestão de Alunos
- Cadastro completo com validação de CPF em tempo real com máscara automática
- Captura de foto via câmera diretamente no cadastro
- Listagem com busca por nome, e-mail, CPF, plano e status
- Ordenação por data de pagamento e vencimento
- Atualização de pagamento, troca de plano e controle de status (ativo/expulso)
- Controle de acesso por perfil: apenas admins podem realizar ações

### 👔 Gestão de Funcionários
- Cadastro de funcionários com definição de nível de acesso (Admin / Básico)
- Captura de foto via câmera no momento do cadastro
- Listagem completa de funcionários cadastrados

### 🔐 Autenticação e Segurança
- Login com e-mail e senha via OAuth2 + JWT
- Tokens com expiração de 8 horas
- Fluxo completo de recuperação de senha via e-mail com código de verificação de 6 dígitos e expiração de 10 minutos
- Controle de rotas privadas no frontend

### 📊 Dashboard
- Total de alunos ativos
- Distribuição de alunos por plano (Basic, Gold, Platinum)
- Total de equipamentos cadastrados
- Quantidade de equipamentos com problema

### 🔧 Manutenção de Equipamentos
- Listagem de equipamentos com status visual (Ativo / Em Manutenção)
- Solicitação de manutenção com envio automático de e-mail para o suporte
- Atualização de status para Ativo diretamente pelo painel
- Busca e filtro por status
- Skeleton loading durante carregamento

### 📷 Reconhecimento Facial (Catraca)
- Script standalone que carrega fotos de alunos e funcionários cadastrados
- Reconhecimento facial em tempo real via câmera
- Identificação automática com nome, tipo e porcentagem de confiança
- Exibe banner verde de acesso liberado ao reconhecer

### 📧 Notificações por E-mail
- Envio de código de verificação para recuperação de senha
- Notificação automática ao suporte quando um equipamento é reportado com problema
- Integração com Gmail via SMTP com senha de app

---

## 🎲 Modelagem de dados - DER (Diagrama Entidade Relacionamento)

<img width="8191" height="4594" alt="Academia Management-2026-05-02-163453" src="https://github.com/user-attachments/assets/b4038040-8067-481c-bb91-eb9c337c2c6d" />

---

## ↔️ Ligações entre telas <-> API Rest

<img width="1218" height="820" alt="Ligações gym_control (2)" src="https://github.com/user-attachments/assets/cc992e60-d9ba-46b3-a38d-6dcad3ff000a" />

---

## 🏗️ Arquitetura do Sistema

### **Back-end**
<a href="https://www.python.org/" target="_blank">
  <img src="https://skillicons.dev/icons?i=py" alt="Python" height="48">
</a>
<a href="https://fastapi.tiangolo.com/" target="_blank">
  <img src="https://skillicons.dev/icons?i=fastapi" alt="FastAPI" height="48">
</a>

### **Front-end**
<a href="https://react.dev/" target="_blank">
  <img src="https://skillicons.dev/icons?i=react" alt="React" height="48">
</a>
<a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript" target="_blank">
  <img src="https://skillicons.dev/icons?i=js" alt="JavaScript" height="48">
</a>

### **Banco de dados (relacional)**
<a href="https://www.sqlite.org/" target="_blank">
  <img src="https://skillicons.dev/icons?i=sqlite" alt="SQLite" height="48">
</a>

### **Ferramentas/Plataformas**
<a href="https://git-scm.com/" target="_blank">
  <img src="https://skillicons.dev/icons?i=git" alt="Git" height="48">
</a>
<a href="https://github.com/" target="_blank">
  <img src="https://skillicons.dev/icons?i=github" alt="Github" height="48">
</a>
<a href="https://code.visualstudio.com/" target="_blank">
  <img src="https://skillicons.dev/icons?i=vscode" alt="VSCode" height="48">
</a>

---

## 🚀 Como Executar o Projeto

Para rodar o ambiente completo, você precisará de dois terminais abertos simultaneamente.

### 1️⃣ Configuração do Back-end

```bash
# Entrar no diretório
cd Back-end

# Criar um ambiente virtual
python -m venv venv

# Ativar o ambiente virtual
.\venv\Scripts\Activate.ps1

# Instalar dependências
pip install -r requirements.txt

# Entre no diretório app
cd app

# Execute o projeto
python main.py
```

### 2️⃣ Configuração do Front-end

```bash
# Entrar no diretório do front-end
cd Front-end/gym_front

# Instalar as dependências
npm install

# Executar o servidor de desenvolvimento
npm run dev

# Acesse no navegador:
http://localhost:5173
```

### 3️⃣ Variáveis de Ambiente

Crie um arquivo `.env` dentro de `Back-end/app` com base no `.env.example`:

```env
EMAIL=seuemail@gmail.com
SENHA=sua_senha_de_app_gmail
JWT=sua_chave_secreta_jwt
```

> Para o e-mail funcionar, é necessário gerar uma **senha de app** no Google em [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords).

### 4️⃣ Reconhecimento Facial (opcional)

```bash
# Instalar dependências
pip install opencv-contrib-python numpy

# Rodar o script dentro de Back-end/app/src
python catraca.py
```

---

### GymControl não é apenas um sistema — é uma solução completa para elevar a gestão de academias a outro nível.
