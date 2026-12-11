# Redis caching and rate limiting

```mermaid
flowchart TD
  A[Request dashboard summary] --> B{Redis cache hit?}
  B -->|Yes| C[Return cached summary]
  B -->|No| D[Calculate from MongoDB]
  D --> E[Cache result when Redis available]
  E --> F[Return summary]
  G[Task mutation] --> H[Invalidate employee cache key]
  I[AI question] --> J[Increment per-user rate counter]
  J --> K{Limit exceeded?}
  K -->|Yes| L[Return HTTP 429]
  K -->|No| M[Continue to RAG]
  J -. Redis unavailable .-> N[Process-local fallback limiter]
```
