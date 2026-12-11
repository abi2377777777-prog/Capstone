# Employee Onboarding Assistant

A modular-monolithic MERN-style SPA with employee/admin roles, onboarding tasks, progress tracking, PDF resources, Redis caching/rate limiting, and document-grounded RAG using Gemini + Pinecone.

## Stack
- Frontend: React, Vite, React Router DOM, Axios, CSS
- Backend: Node.js, Express, MongoDB/Mongoose, JWT, bcryptjs
- Supporting services: Redis (optional fallback), Gemini, Pinecone
- PDF: Multer memory storage + pdf-parse
- Tests: Jest + Supertest
- Deployment: Docker, GitHub Actions, Vercel, Render

## Prerequisites
Node.js 20+, npm, MongoDB Atlas (or local MongoDB). Redis, Gemini and Pinecone are optional for basic app development; configure them to enable their features.

## Run locally

### 1. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run seed:admin
npm run seed:demo
npm run dev
```
The API listens on `http://localhost:5000`. The seed scripts create accounts only when they do not already exist. Change the sample passwords immediately.

### 2. Frontend
In another terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Open the Vite URL, normally `http://localhost:5173`.

## Sample local accounts
Created by the seed scripts:
- Admin: `admin@example.com` / `ChangeMe_Admin_123!`
- Employee: `employee@example.com` / `ChangeMe_Employee_123!`

These are development-only credentials. Change them before sharing or deploying. Never commit `.env` files.

## Environment variables

### Backend (`backend/.env`)
See `backend/.env.example`. Variables:
`NODE_ENV`, `PORT`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `FRONTEND_URL`, `REDIS_URL`, `GEMINI_API_KEY`, `GEMINI_CHAT_MODEL`, `GEMINI_EMBEDDING_MODEL`, `GEMINI_EMBEDDING_DIMENSION`, `PINECONE_API_KEY`, `PINECONE_INDEX`, `PINECONE_NAMESPACE`, `PINECONE_CLOUD`, `PINECONE_REGION`, `AI_RATE_LIMIT_WINDOW_MS`, `AI_RATE_LIMIT_MAX`, `RAG_SIMILARITY_THRESHOLD`, `MAX_PDF_SIZE_BYTES`.

### Frontend (`frontend/.env`)
`VITE_API_URL` only. Do not put API keys in frontend variables.

## Tests
```bash
cd backend
npm test
```
The RAG tests mock Gemini and Pinecone adapters. Redis fallback is tested without requiring a Redis server.

## Docker
```bash
cd backend
docker build -t employee-onboarding-api .
docker run --env-file .env -p 5000:5000 employee-onboarding-api
```

## Deployment
1. Create MongoDB Atlas database and set `MONGODB_URI`.
2. Provision hosted Redis (for example Upstash) and set `REDIS_URL`.
3. Create a Pinecone index with the exact dimension configured by `GEMINI_EMBEDDING_DIMENSION`; use a cosine metric. Confirm the selected Gemini embedding model supports that dimension.
4. Set Gemini and Pinecone credentials in Render environment variables.
5. Deploy `backend/` to Render using the Dockerfile or Node runtime (`npm start`).
6. Deploy `frontend/` to Vercel. Set `VITE_API_URL` to the deployed backend URL plus `/api`.
7. Set backend `FRONTEND_URL` to the exact deployed Vercel origin.
8. Run the admin seed command against the production database through a secure one-off shell. Do not use the sample password in production.

Live frontend URL: Add your deployed Vercel URL here.
Live backend URL: Add your deployed Render URL here.

## Redis fallback strategy
Redis is optional. Dashboard summaries are computed from MongoDB when Redis is unavailable. AI rate limiting uses Redis when connected and falls back to a process-local in-memory limiter otherwise. The in-memory fallback is intentionally best-effort and is not shared across multiple backend instances. Cache invalidation is performed after task mutations.

## RAG safety and behavior
PDF text is chunked and embedded in the backend. Pinecone stores vectors and chunk metadata. The query path checks a configurable similarity threshold before calling Gemini. If no retrieved chunk passes the threshold, the API returns an explicit not-found-in-documents response and does not call the chat model. Generated answers are instructed to use only retrieved excerpts and to state when the excerpts do not contain an answer. This is retrieval grounding, not a guarantee against every model error; review policy documents and outputs before relying on them.

## API overview
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET/POST/DELETE /api/employees` (admin)
- `GET/POST /api/tasks`, `PATCH /api/tasks/:id/complete`, `PATCH /api/tasks/:id`, `DELETE /api/tasks/:id`
- `GET /api/progress/me`, `GET /api/progress/:employeeId` (admin)
- `GET/POST /api/resources`, `GET /api/resources/:id/download`, `DELETE /api/resources/:id`
- `POST /api/ai/ask`, `GET /api/ai/history`

## Project layout
See the `frontend/`, `backend/`, `docs/`, and `.github/workflows/ci.yml` directories.
