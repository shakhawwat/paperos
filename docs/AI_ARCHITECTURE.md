# Future AI Architecture

No AI provider is implemented during the foundation phase. Future AI capabilities will be assembled behind stable internal interfaces.

## Boundaries

- **LLM provider abstraction:** normalized generation/streaming requests, model capabilities, timeouts, retries, usage, and policy metadata.
- **Embedding provider abstraction:** versioned models, dimensions, batching, normalization, and document/query purpose.
- **Retrieval layer:** tenant-scoped candidate generation with explicit provenance and filter enforcement.
- **Reranker:** provider-neutral scoring of authorized candidates, with model/version recorded.
- **Agent orchestration:** bounded workflows with explicit tools, budgets, approval points, durable state, and cancellation—not unrestricted autonomy.
- **Evaluation:** offline datasets plus online quality, safety, latency, and cost signals.
- **Tracing:** correlation across ingestion, retrieval, generation, and verification while redacting sensitive content.
- **Provenance:** every generated research claim can link to source document, location, retrieval/run version, and verification status.

## Safety and isolation

Documents, retrieval results, web content, and tool output are untrusted. They are delimited as data and cannot redefine system instructions or authorization. Provider calls include only data authorized for the active workspace and purpose. Caches, traces, evaluation stores, and worker messages must retain the same tenant boundary.

Provider selection will be configuration-driven and capability-based. Domain services depend on internal protocols rather than vendor SDK types, allowing hosted and local models to coexist later.
