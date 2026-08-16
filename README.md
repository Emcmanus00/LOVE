# Love Starter — Full-stack dating site starter

Quick starter with an Express API (SQLite) and a Vite + React frontend.

Run locally:

1. Install dependencies for both projects:

```bash
npm run install-all
```

2. Start both dev servers:

```bash
npm run dev
```

Server runs on `http://localhost:4000` and client on `http://localhost:5173`.

API endpoints:
- `POST /api/signup` — create user
- `POST /api/login` — login (returns JWT)
- `GET /api/profiles` — list public profiles

Docker (recommended on Windows):

1. Build and start services with Docker Compose:

```bash
docker compose up --build
```

2. Stop and remove containers:

```bash
docker compose down
```

The Compose stack maps ports: server `4000`, client `5173` (client served by nginx).
