# 🏋️‍♂️ GymControl - Sistema de Gestão de Academias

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

## 🌐 Acesso ao Sistema

> ⚠️ **Atenção:** O backend está hospedado no Render (plano gratuito). A **primeira requisição pode demorar até 30 segundos** para acordar o servidor.

**🔗 Link:** [gym-controll.vercel.app](https://gym-controll.vercel.app)

**Conta de demonstração:**
| Campo | Valor |
|---|---|
| E-mail | `user01.gymcontrol@gmail.com` |
| Senha | `12345678910` |

> Esta conta possui acesso **básico** — não é possível cadastrar funcionários nem executar ações na listagem de alunos (pagamento, troca de plano, expulsão). Para acesso completo é necessária uma conta **admin**.

---

## ✨ Funcionalidades

### 👥 Gestão de Alunos
- Cadastro completo com validação de CPF em tempo real com máscara automática
- Captura de foto via câmera diretamente no cadastro, armazenada no Cloudinary
- Listagem com busca por nome, e-mail, CPF, plano e status
- Busca mantém contexto e filtra em tempo real sem chamadas extras à API
- Ordenação por data de pagamento e vencimento
- Atualização de pagamento, troca de plano e controle de status (ativo/expulso)
- Controle de acesso por perfil: apenas admins podem realizar ações

### 👔 Gestão de Funcionários
- Cadastro de funcionários com definição de nível de acesso (Admin / Básico)
- Captura de foto via câmera no momento do cadastro, armazenada no Cloudinary
- Listagem completa de funcionários cadastrados

### 🔐 Autenticação e Segurança
- Login com e-mail e senha via OAuth2 + JWT
- Tokens com expiração de 8 horas
- Fluxo completo de recuperação de senha via e-mail com código de verificação de 6 dígitos e expiração de 10 minutos
- Controle de rotas privadas no frontend
- Rate Limiting para controle de requisições em rotas

### 📊 Dashboard
- Total de alunos ativos
- Distribuição de alunos por plano (Basic, Gold, Platinum)
- Total de equipamentos cadastrados
- Quantidade de equipamentos com problema

### 🔧 Manutenção de Equipamentos
- Listagem de equipamentos com status visual (Ativo / Em Manutenção)
- Fotos dos equipamentos armazenadas no Cloudinary
- Solicitação de manutenção com envio automático de e-mail para o suporte via SendGrid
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
- Integração com **SendGrid** via API HTTP — sem bloqueio de portas SMTP em produção

### 🔄 Scheduler Automático
- Job diário via **GitHub Actions** que inativa automaticamente alunos com mensalidade vencida
- Alunos expulsos não são afetados pelo scheduler
- Roda todo dia às 3h UTC (meia noite no Brasil)

---

## 🎲 Modelagem de dados - DER (Diagrama Entidade Relacionamento)

<img width="8191" height="4594" alt="Academia Management-2026-05-02-163453" src="https://github.com/user-attachments/assets/b4038040-8067-481c-bb91-eb9c337c2c6d" />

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

### **Banco de dados**
<a href="https://www.postgresql.org/" target="_blank">
  <img src="https://skillicons.dev/icons?i=postgres" alt="PostgreSQL" height="48">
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

## 🚀 Deploy

| Camada | Serviço | Descrição |
|---|---|---|
| Frontend | **Vercel** | Deploy automático a cada push na `main` |
| Backend | **Render** | Web Service com deploy automático |
| Banco de Dados | **Render PostgreSQL** | Banco relacional em produção |
| Imagens | **Cloudinary** | Armazenamento de fotos de alunos e equipamentos |
| E-mail | **SendGrid** | Envio de emails via API HTTP |
| Scheduler | **GitHub Actions** | Job diário para inativação de mensalidades vencidas |

---

### GymControl não é apenas um sistema — é uma solução completa para elevar a gestão de academias a outro nível.
