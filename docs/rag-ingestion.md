# RAG ingestion workflow

```mermaid
flowchart TD
  A[Admin uploads PDF] --> B[Multer memory upload and validation]
  B --> C[Extract text with pdf-parse]
  C --> D[Split into overlapping chunks]
  D --> E[Gemini embedding model]
  E --> F[Check configured vector dimension]
  F --> G[Upsert vectors and metadata to Pinecone]
  G --> H[Save resource metadata and PDF Buffer in MongoDB]
```
