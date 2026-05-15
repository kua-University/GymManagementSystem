# FlexCore Architecture

FlexCore is a full-stack gym management prototype with a React + TypeScript frontend and a dependency-free Node.js API.

## Design Patterns Used

| Pattern | File | Purpose |
| --- | --- | --- |
| Repository | `server/repositories/inMemoryRepository.js` | Hides the storage details from the rest of the app. The service does not care whether data comes from memory, a database, or an API. |
| Service Layer | `server/services/gymService.js` | Keeps business rules in one place, such as dashboard summaries and member validation. |
| Controller | `server/controllers/gymController.js` | Maps HTTP routes to service methods and keeps request handling separate from business logic. |
| Factory | `server/appFactory.js` | Builds the app by wiring repositories, services, controllers, and routes together. |
| Strategy | `server/patterns/classCapacityStrategy.js` | Selects class capacity labels using replaceable rules. |

## DevOps

- `Dockerfile` builds the frontend and serves the API from one production container.
- `docker-compose.yml` starts the full app locally on port `3000`.
- `.github/workflows/ci.yml` runs install, lint, API tests, and frontend build on GitHub Actions.
- `.dockerignore` and `.gitignore` keep dependencies and generated artifacts out of the repository.

## Runtime Flow

1. The browser loads the React app.
2. React requests `/api/dashboard`, `/api/members`, and `/api/classes`.
3. The Node controller receives the request.
4. The service applies business rules.
5. The repository returns the current data.
6. React renders dashboard metrics, member records, and class capacity.
