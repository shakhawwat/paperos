# Product Requirements

## Vision and users

PaperOS is a secure AI-native workspace that helps academic researchers, MSc and PhD students, research assistants, AI researchers, laboratories, and technical R&D teams move from literature collection to evidence-grounded synthesis. It is intended to become a serious multi-tenant SaaS product, not a demonstration application.

## Core research workflow

The intended workflow is to create a workspace and project, collect scientific papers, read and annotate source material, ingest and index documents, ask bounded research questions, inspect evidence and page-level citations, compare papers, preserve notes, and eventually coordinate repeatable research agents and experiments. Every derived answer must remain traceable to authorized source material.

## MVP scope

The MVP is expected to include, in sequence:

1. Authentication
2. Workspaces
3. Research projects
4. Paper library
5. PDF upload
6. Scientific parsing
7. Semantic chunking
8. Embeddings
9. Hybrid retrieval
10. Research chat
11. Page-level citations
12. Evidence viewer
13. Basic paper intelligence
14. Basic paper comparison

These capabilities are requirements, not claims about the current foundation implementation.

## Post-MVP direction

Post-MVP work may add literature discovery, research-gap analysis, specialized research agents, knowledge graphs, experiment management, multimodal understanding, collaboration, institutional administration, and deeper evaluation and observability.

## Non-goals

- Replacing peer review, domain expertise, or researcher judgment
- Presenting generated claims without inspectable provenance
- Training foundation models in the initial product
- A microservice platform, generic document-management system, or consumer chat clone
- Cross-workspace retrieval or sharing without explicit, server-verified authorization
