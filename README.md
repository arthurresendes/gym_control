
# 🏋️‍♂️ GymControl - Sistema de Gestão de Academias

O **GymControl** é uma solução Full Stack robusta desenvolvida para otimizar a administração de unidades fitness. O sistema integra um Back-end de alta performance construído com **FastAPI** e um Front-end dinâmico em **React**, permitindo o controle total sobre funcionários, alunos, planos e seus devidos aparelhos.

---

## 🎯 Objetivo do Projeto

Oferecer uma plataforma centralizada para gestores de academia que necessitam de:
* **Autenticação Segura**: Sistema de login baseado em OAuth2 e JWT (JSON Web Tokens).
* **Gestão de Membros**: Controle completo de alunos, situações cadastrais e idades.
* **Administração Financeira**: Vinculação de mensalidades a planos (Basic, Gold, Platinum).
* **Controle de Ativos**: Monitoramento de equipamentos e status de manutenção por unidade.
* **Dashboards**: Visualização de dashboards dinmicos para o seu negócio.

---

## 🏗️ Arquitetura do Sistema

### **Back-end**
<img src="https://skillicons.dev/icons?i=py" alt="Python" height="48"> <img src="https://skillicons.dev/icons?i=fastapi" alt="FastAPI" height="48">

### **Front-end**
<img src="https://skillicons.dev/icons?i=react" alt="React" height="48"> <img src="https://skillicons.dev/icons?i=js" alt="JavaScript" height="48">

### **Banco de dados (relacional)**
<img src="https://skillicons.dev/icons?i=sqlite" alt="SQLite" height="48">

### **Ferramentas/Plataformas**
<img src="https://skillicons.dev/icons?i=git" alt="Git" height="48"> <img src="https://skillicons.dev/icons?i=github" alt="Github" height="48"> <img src="https://skillicons.dev/icons?i=vscode" alt="VSCode" height="48">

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

# Entre no dirétorio app 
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

--------------------------------------------------------------------------------------------------------------------------

### GymControl não é apenas um sistema — é uma solução completa para elevar a gestão de academias a outro nível.
