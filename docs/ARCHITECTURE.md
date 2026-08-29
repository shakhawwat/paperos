# Architecture

## System shape

```text
Browser / Next.js
        |
        v
FastAPI route layer
        |
        v
Services and domain modules
        |
        v
SQLAlchemy -> PostgreSQL + pgvector

Supporting services: Redis, object storage, background worker, future LLM gateway
```

PaperOS starts as a modular monolith. One deployable backend keeps transactions, authorization decisions, schema evolution, and operational ownership understandable while the domain is still evolving. Internal boundaries provide most of the maintainability benefits of services without network contracts, distributed transactions, duplicated infrastructure, or premature operational overhead. A module should be extracted only when measured scaling or ownership needs justify it.

## Runtime responsibilities

- **Frontend:** presentation, browser navigation, accessible interaction, and calls to the public backend contract. It does not make authorization decisions.
- **API layer:** input validation, dependency wiring, protocol concerns, and response mapping. Handlers remain thin.
- **Services/modules:** business rules, authorization orchestration, transaction boundaries, and domain operations.
- **Persistence:** SQLAlchemy mappings and explicit repository/query operations against PostgreSQL. pgvector will support scoped vector search.
- **Redis:** future caching, rate-limit coordination, and worker transport. It is not the system of record.
- **Object storage:** future private document bytes and derived artifacts, accessed through server-authorized operations or short-lived signed URLs.
- **Workers:** future ingestion and other retryable, long-running jobs. Worker authorization context must be explicit.
- **LLM gateway:** future provider-neutral interface for generation, embeddings, reranking, policy, tracing, and cost controls.

## Planned module boundaries

Identity and access, workspaces, research projects, paper library, document ingestion, retrieval, conversations, citations/evidence, paper intelligence, comparison, notes, agents, experiments, and audit/operations will be separate domain modules inside the backend. Modules may share infrastructure but should not bypass each other's public service contracts casually.

## Cross-cutting constraints

Configuration is environment-based. Authorization and tenant scoping are server-enforced. Database changes use migrations. External interfaces are typed and tested. Sensitive content is excluded from routine logs. Observability, rate limiting, backups, and deployment topology will be hardened before production launch.
