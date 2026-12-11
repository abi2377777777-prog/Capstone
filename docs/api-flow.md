# API request and response flow

```mermaid
sequenceDiagram
  participant UI as React SPA
  participant API as Express API
  participant MW as JWT/RBAC middleware
  participant C as Controller
  participant DB as MongoDB
  UI->>API: HTTP request + Bearer JWT
  API->>MW: Authenticate and authorize
  MW-->>API: Verified user and role
  API->>C: Validated request
  C->>DB: Read or write records
  DB-->>C: Result
  C-->>UI: JSON response + HTTP status
```
