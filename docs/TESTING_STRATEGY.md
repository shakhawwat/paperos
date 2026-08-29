# Testing Strategy

Testing follows the architecture and favors behavior over implementation details.

## Backend

- **Unit tests:** pure domain rules and services with controlled boundaries.
- **Integration tests:** SQLAlchemy queries, PostgreSQL constraints, Redis interactions, object storage adapters, and worker behavior against representative services.
- **API tests:** validation, status codes, response contracts, authentication, authorization, and failure mapping through the ASGI application.
- **Migration tests:** upgrade a clean database and representative prior schemas; verify required data transitions and constraints.
- **Tenant-isolation tests:** attempt cross-workspace reads, writes, searches, downloads, job access, and indirect-ID traversal for every tenant-owned feature.

## Frontend

- **Component tests:** accessible user-visible behavior and state transitions with Vitest and Testing Library.
- **Integration tests:** routing, API adapters, forms, and loading/error/empty/permission states using controlled network boundaries.
- **E2E tests:** Playwright exercises critical workflows in a production-like stack. Keep E2E coverage focused and deterministic.

## AI evaluation

Future AI work requires versioned evaluation datasets and measures for retrieval relevance, grounding, citation correctness, unsupported claims, tenant isolation, latency, and cost. Provider/model changes must be compared against an accepted baseline. Stochastic checks use tolerances and recorded configurations rather than brittle exact strings.

CI runs deterministic lint, type, unit, API, build, and frontend checks. Integration and E2E suites may use separate jobs as infrastructure is introduced. A check is reported as passing only when executed.
