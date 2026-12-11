# MongoDB schema

```mermaid
erDiagram
  USER ||--o{ TASK : assigned
  USER ||--o{ RESOURCE : uploads
  USER ||--o{ CHAT_HISTORY : asks
  USER {
    ObjectId _id
    string name
    string email
    string password
    string role
  }
  TASK {
    ObjectId _id
    string title
    string description
    ObjectId employeeId
    string status
    date createdAt
  }
  RESOURCE {
    ObjectId _id
    string title
    string fileName
    Buffer data
    ObjectId uploadedBy
    date createdAt
  }
  CHAT_HISTORY {
    ObjectId _id
    ObjectId employeeId
    string question
    string answer
    string[] sourceDocuments
    date createdAt
  }
```
Pinecone stores vectors separately with `resourceId`, `title`, `chunkNumber`, and `text` metadata.
