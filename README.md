# PaperOS

PaperOS is an AI-native research workspace intended for researchers, graduate students, research assistants, laboratories, and technical R&D teams.

**Current phase: Foundation.** This repository currently provides engineering conventions, local infrastructure, and minimal application bootstraps. Authentication, workspaces, paper management, ingestion, retrieval, citations, and other research capabilities are planned but are not implemented.

## Architecture

PaperOS begins as a modular monolith: a Next.js web application calls a FastAPI backend whose service and module layers will own business logic and PostgreSQL access. PostgreSQL with pgvector is the durable store; Redis is reserved for caching and background work. Object storage, workers, and provider-neutral AI integrations will be introduced only when their product phases require them.

## Technology stack

- Frontend: Next.js App Router, React, TypeScript, Tailwind CSS, Vitest
- Backend: Python, FastAPI, Pydantic Settings, SQLAlchemy, Alembic, Pytest
- Data: PostgreSQL with pgvector; Redis
- Tooling: Ruff, ESLint, Docker Compose, GitHub Actions

## Repository structure

```text
backend/             FastAPI application, persistence foundation, migrations, tests
frontend/            Next.js application and frontend tests
docs/                Product and engineering documentation
infrastructure/      Future environment-specific infrastructure assets
scripts/             Repository automation
.github/workflows/   Continuous integration
```

## Prerequisites

- Python 3.12+
- [uv](https://docs.astral.sh/uv/) for Python environment and dependency management
- Node.js 20+ and npm
- Docker with Compose v2 for local data services

Copy `.env.example` to `.env` for local development and change local credentials if needed. Never commit `.env`.
`POSTGRES_PORT` and `REDIS_PORT` can be changed when the standard host ports are already in use; keep `DATABASE_URL` and `REDIS_URL` aligned with those host ports.

## Local infrastructure

```bash
docker compose up -d postgres redis
docker compose ps
```

Application processes run natively during this phase to keep the development loop simple.

## Backend

```bash
cd backend
uv sync --all-groups
uv run uvicorn app.main:app --reload
uv run pytest
uv run ruff check .
uv run ruff format --check .
uv run alembic upgrade head
uv run alembic revision --autogenerate -m "describe change"
```

The API is available at `http://localhost:8000`; `GET /health` is the initial operational endpoint.

## Frontend

```bash
cd frontend
npm ci
npm run dev
npm run lint
npm run type-check
npm test
npm run build
```

The web application is available at `http://localhost:3000`. Set `NEXT_PUBLIC_API_BASE_URL` to the browser-accessible API origin; it must never contain credentials.

## Database migrations

Alembic is configured against `DATABASE_URL`. Start PostgreSQL before running online migration commands. Migrations are committed under `backend/alembic/versions/`; product tables will be introduced in their respective feature phases.

## Testing and CI

Backend tests use Pytest and FastAPI's test client. Frontend tests use Vitest and Testing Library. GitHub Actions installs locked dependencies and runs backend lint/tests plus frontend lint, type checking, tests, and production build. CI performs validation only and does not deploy.

## Documentation

- [Product requirements](docs/PRODUCT_REQUIREMENTS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Database principles](docs/DATABASE.md)
- [Security](docs/SECURITY.md)
- [Testing strategy](docs/TESTING_STRATEGY.md)
- [AI architecture](docs/AI_ARCHITECTURE.md)
- [RAG architecture](docs/RAG_ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
