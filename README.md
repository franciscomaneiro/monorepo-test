# Movie Monorepo (Frontend + Backend)

Unified repository containing:

- `backend/` NestJS 11 API for movie search + favorites persistence
- `frontend/` Next.js (App Router) UI for searching and managing favorites

The backend proxies OMDb searches and stores user-selected favorites using a pluggable persistence layer (in-memory or SQLite). The frontend consumes the backend API, providing search, listing, and removal UX.

---
## 1. Architecture Overview

Layered separation:

- **Domain / Features**: Movies, Favorites (interfaces + DTOs)
- **Infrastructure**: Persistence implementations (memory, SQLite) hidden behind repository token
- **Application**: NestJS modules wiring services + validation + configuration
- **Presentation**: REST controllers (backend) and Next.js pages/components (frontend)

Cross-cutting concerns: validation (class-validator), configuration schema (Joi), typed APIs, and future room for caching/auth.

---
## 2. Backend Details (`backend/`)

Key traits:

- Modular NestJS design (MoviesModule, FavoritesModule, PersistenceModule)
- Environment driven persistence: `PERSISTENCE=memory|sqlite`
- SQLite via `better-sqlite3` for simple embedded durability
- In-memory implementation for fast ephemeral dev/testing
- Central config service validates required variables (OMDb key, persistence mode)
- Vitest test suite (unit + lightweight integration with Supertest)

API Summary:

| Method | Path              | Purpose                            |
|--------|-------------------|------------------------------------|
| GET    | /health           | Liveness probe                     |
| GET    | /movies?q=term    | Search OMDb through backend proxy  |
| GET    | /favorites        | List favorites                     |
| POST   | /favorites        | Add favorite (MovieSummary body)   |
| DELETE | /favorites/:id    | Remove favorite by IMDb id         |

`MovieSummary` interface:
```
interface MovieSummary {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}
```

Persistence rationale: isolates DB concerns for rapid swapping to Postgres/Prisma or adding Redis cache without touching feature services.

Run backend:
```
cd backend
npm install
npm run dev   # http://localhost:4000
```

Environment (backend):
- `PORT` (default 4000)
- `OMDB_API_KEY` (required for real queries; demo fallback acceptable temporarily)
- `PERSISTENCE` (`memory` | `sqlite`)
- `SQLITE_PATH` (default `data.sqlite` when sqlite selected)

---
## 3. Frontend Details (`frontend/`)

Stack:
- Next.js 14 (App Router)
- React 18 + TypeScript
- React Query (@tanstack/react-query) for API state + caching
- Vitest + Testing Library for component/unit tests

Core UI flows:
- Search page: debounced query → backend `/movies` → result list/cards
- Favorites page: fetch `/favorites`, removal actions, optimistic updates
- Shared components: search input, movie card, favorites badge/count

API Access: central helper (e.g. `lib/api.ts` or similar) reading `NEXT_PUBLIC_API_BASE`.

Run frontend:
```
cd frontend
npm install
npm run dev   # http://localhost:3000
```
Ensure backend running; configure:
```
# frontend/.env.local
NEXT_PUBLIC_API_BASE=http://localhost:4000
```

---
## 4. Local Development Workflow

Two terminal approach:
```
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

Optional improvement: root workspace orchestration (top-level `package.json` with npm/yarn/pnpm workspaces and shared scripts: `dev:all`, `test:all`, `lint`). Not implemented.

---
## 5. Testing

Backend:
```
cd backend
npm test
```
Frontend:
```
cd frontend
npm test
```
Potential future E2E: Playwright to exercise search → add favorite → list/delete.

---
## 6. Environment Variables Quick Reference

Backend:
| Var            | Default      | Notes                                |
|----------------|--------------|--------------------------------------|
| PORT           | 4000         | API port                             |
| OMDB_API_KEY   | demo         | Replace for production               |
| PERSISTENCE    | memory       | `memory` or `sqlite`                 |
| SQLITE_PATH    | data.sqlite  | File used when sqlite mode selected  |

Frontend:
| Var                   | Example                    | Notes                 |
|-----------------------|----------------------------|-----------------------|
| NEXT_PUBLIC_API_BASE  | http://localhost:4000      | Backend base URL      |

---
## 7. Conventions

- TypeScript strict recommended (enable later if not already)
- Absolute imports via tsconfig path mapping (potential enhancement)
- Keep domain models in backend decoupled; if shared types needed, introduce `packages/types` workspace.

---
## 8. Potential Improvements

(Informational list only – possible directions, not scheduled work.)

Monorepo Level:
- Root workspaces + shared lint/build scripts
- Docker Compose (api, frontend, SQLite volume)
- Shared `types` and/or `ui` package
- Redis caching for search results (TTL)
- Auth (JWT / session) and user-scoped favorites
- Rate limiting + request metrics (Prometheus)

Backend:
- Pagination for `/favorites`
- OMDb error handling with caching / circuit breaker
- Postgres via Prisma adapter

Frontend:
- Loading skeletons and error boundaries
- Infinite scroll for movie search
- Optimistic favorites re-ordering

---
## 9. Getting Started (TL;DR)
```
# Backend
cd backend && npm install && npm run dev
# Frontend (separate terminal)
cd frontend && npm install && npm run dev
# Visit http://localhost:3000
```
Provide a valid `OMDB_API_KEY` for production-quality results.

---
## 10. License
Internal / TBD.

