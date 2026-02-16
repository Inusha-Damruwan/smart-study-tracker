# Academic Dashboard Backend

This is a minimal Node.js + Express backend for the Academic Task Management frontend.

Features:
- JWT authentication (bcrypt + jsonwebtoken)
- REST APIs for users, tasks, goals, monthly plans
- Mongoose models and validation
- Authentication middleware to protect routes
- CORS enabled for frontend communication

Quick start:

1. Install dependencies

```bash
cd backend
npm install
```

2. Copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`.

3. Start the server

```bash
npm run dev
```

The API will run on the port in `.env` (default 4000). Endpoints are mounted under `/api/*` (e.g. `/api/auth/login`, `/api/tasks`).
