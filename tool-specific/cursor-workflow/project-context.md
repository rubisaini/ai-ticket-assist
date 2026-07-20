# Project Context (Cursor)

## Project

Support Ticket Management System — AI Capability Exercise (Core)

## Stack

- **Backend:** Node.js 20+, Express, TypeScript, better-sqlite3
- **Frontend:** React 19, Vite, TypeScript, React Router
- **Database:** SQLite (`database/tickets.db`)
- **Tests:** Vitest + Supertest

## Conventions

- API JSON uses camelCase; database columns use snake_case
- Errors: `{ error: string }` with HTTP 400 (bad transition), 404 (not found), 422 (validation)
- Status changes ONLY via `PATCH /api/tickets/:id/status`
- Field updates via `PUT /api/tickets/:id` (no status field)

## State Machine (non-negotiable)

```
open         → in_progress, cancelled
in_progress  → resolved, cancelled
resolved     → closed
closed       → (terminal)
cancelled    → (terminal)
```

## Scope

- Core only — no authentication, no user CRUD UI, no pagination
- Users are seeded only
- Integration tests for state machine are mandatory

## Key Files

- `src/server/stateMachine.ts` — transition rules
- `src/server/routes.ts` — API endpoints
- `tests/stateMachine.test.ts` — integration tests
- `client/src/TicketDetailPage.tsx` — detail UI with status change

## Commands

```bash
npm install && npm run db:setup && npm run dev && npm test
```
