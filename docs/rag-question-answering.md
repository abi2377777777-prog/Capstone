# RAG question-answering workflow

```mermaid
flowchart TD
  A[Employee asks question] --> B[Authenticate and rate limit]
  B --> C[Embed question with same Gemini embedding model]
  C --> D[Query Pinecone top-k]
  D --> E{Any score above threshold?}
  E -->|No| F[Return not found in uploaded documents]
  E -->|Yes| G[Send retrieved excerpts and question to Gemini]
  G --> H[Answer only from supplied excerpts]
  H --> I[Save answer and source titles in ChatHistory]
  I --> J[Return answer and sources to React]
```
