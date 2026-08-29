# Future RAG Architecture

The planned evidence-grounded retrieval path is:

```text
Question
  -> query understanding
  -> vector retrieval + keyword retrieval
  -> result fusion
  -> reranking
  -> context selection
  -> LLM generation
  -> citation verification
```

Vector and keyword retrieval are complementary candidate generators. Fusion must avoid assuming incomparable raw scores are equivalent. Reranking and context selection operate only on authorized candidates and preserve stable source identifiers and location metadata. Generation receives clearly delimited evidence. Verification maps claims back to evidence and labels unsupported or ambiguous claims rather than inventing citations.

## Required metadata filters

Every query must enforce server-derived scope before candidates leave storage:

- workspace
- project, when the question is project-bounded
- paper, when explicitly selected
- section, when requested
- page or page range, when requested

PaperOS must never perform cross-workspace retrieval. Post-filtering an unscoped global search is not an acceptable tenant boundary. Indexes, caches, background jobs, evaluation datasets, and traces must all preserve workspace ownership.

Retrieval artifacts should record document/chunk identity, page and section provenance, parser and embedding versions, scores by stage, applied filters, and the final context selection decision.
