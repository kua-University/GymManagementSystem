# FlexCore Gym Management System

FlexCore is a full-stack gym management prototype built with React, TypeScript, and Node.js. It includes a dashboard, members view, classes view, API endpoints, tests, Docker support, and a GitHub Actions CI workflow.

## Features

- Dashboard metrics and attendance percentages from the backend API
- Members table with filters and a working add-member flow
- Classes view with capacity status labels
- Node.js API routes for health, dashboard, members, and classes
- Design patterns documented in `docs/ARCHITECTURE.md`
- Dockerfile, Docker Compose, and GitHub Actions DevOps setup

## Run Locally

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Start the backend in a second terminal:

```bash
npm run dev:api
```

The frontend runs on Vite and the API runs on `http://localhost:3000`.

## Production Build

```bash
npm run build
npm start
```

Open `http://localhost:3000`.

## Docker

```bash
docker compose up --build
```

Open `http://localhost:3000`.

## Quality Checks

```bash
npm run lint
npm test
npm run build
```

## API Routes

- `GET /api/health`
- `GET /api/dashboard`
- `GET /api/members`
- `POST /api/members`
- `GET /api/classes`

## GitHub Percentage Note

The repository now contains real app code, backend code, Docker, YAML CI, CSS, and docs. `node_modules` and `dist` are ignored so GitHub language percentages will focus on your own project files instead of installed packages.
