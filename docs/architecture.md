# High-level architecture

```mermaid
flowchart TB
  U[Employee or Admin] --> FE[React SPA]
  FE -->|HTTPS REST / JSON / PDF| API[Express API]
  API --> AUTH[JWT and RBAC middleware]
  AUTH --> CTRL[Controllers and services]
  CTRL --> DB[(MongoDB Atlas)]
  CTRL --> REDIS[(Redis cache and rate limits)]
  CTRL --> RAG[RAG service]
  RAG --> GEM[Gemini embeddings and LLM]
  RAG --> PC[(Pinecone vector index)]
```
