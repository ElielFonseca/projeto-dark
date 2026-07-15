# Projeto Dark Web — Dark Ops Portal

Sistema full-stack com tema dark, login, cadastro público, painel admin e gerenciamento de operações com sistema de XP.

## Stack

| Camada   | Tecnologia                          |
|----------|-------------------------------------|
| Frontend | Next.js 15 + React 19 + Tailwind CSS |
| Backend  | NestJS + Prisma + JWT               |
| Banco    | PostgreSQL                          |

## Estrutura

```
Projeto Dark/
├── backend/             → API NestJS (porta 3001)
├── frontend/            → Next.js (porta 3000)
└── docker-compose.yml   → PostgreSQL
```

## Pré-requisitos

- Node.js 18+
- Docker (para PostgreSQL) ou PostgreSQL instalado localmente

## Como rodar

### 1. Banco de dados

```bash
docker compose up -d
```

Ou, se o PostgreSQL estiver instalado no Windows:

```powershell
& "C:\Program Files\PostgreSQL\17\bin\pg_ctl.exe" start -D "C:\Program Files\PostgreSQL\17\data"
```

### 2. Backend

```bash
cd backend
cp .env.example .env   # se necessário
npm install
npx prisma migrate dev --name init
npx prisma db seed
npm run start:dev
```

API: http://localhost:3001  
Swagger: http://localhost:3001/api/docs

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

App: http://localhost:3000

## Contas de teste (seed)

| Tipo  | Email               | Senha     |
|-------|---------------------|-----------|
| Admin | admin@darkops.com   | admin123  |
| User  | user@darkops.com    | user123   |

## Funcionalidades

### Autenticação
- Cadastro público (`/register`) — sempre cria role `USER`
- Login com JWT (landing `/` com scroll para login, ou `/login`)
- Proteção de rotas no frontend

### Usuário (USER)
- Dashboard com operações pessoais
- Criar, atualizar status e remover operações
- Sistema de XP: +15 ao iniciar, +25 ao concluir (nível a cada 100 XP)

### Admin (ADMIN)
- Dashboard com estatísticas e gráficos
- Listar, criar, editar e remover usuários
- Alterar role (`USER`/`ADMIN`) e status (`ACTIVE`/`INACTIVE`)
- Ver origem do usuário (cadastro público vs criado pelo admin)

## Endpoints da API

```
POST   /auth/register
POST   /auth/login
GET    /auth/me

GET    /operations
POST   /operations
PATCH  /operations/:id
DELETE /operations/:id

GET    /admin/dashboard
GET    /admin/users
POST   /admin/users
PATCH  /admin/users/:id
DELETE /admin/users/:id
```

## Variáveis de ambiente

### Backend (`backend/.env`)

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/projeto_dark_web"
JWT_SECRET="seu-secret"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_SECRET="seu-refresh-secret"
JWT_REFRESH_EXPIRES_IN="7d"
FRONTEND_URL="http://localhost:3000"
PORT=3001
```

### Frontend (`frontend/.env.local`)

```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Tema

Interface dark com paleta cyber/ops:
- Background: `#0a0a0f`
- Surface: `#12121a`
- Primary: `#7c3aed`
- Accent: `#06b6d4`
