# Design Notes

## Architecture Overview

```
┌─────────────┐     HTTP/JSON      ┌──────────────┐     SQL      ┌────────┐
│  React SPA  │ ◄──────────────► │ Express API  │ ◄──────────► │ SQLite │
│  (Vite)     │   localhost:5173 │  :3001       │              │  file  │
└─────────────┘                  └──────────────┘              └────────┘
```

Monorepo with npm workspaces. Frontend proxies `/api` to backend in dev.

## Frontend Design

- **Pages:** Ticket list (search + filter), Ticket detail (edit + comments + status)
- **Components:** `TicketList`, `TicketForm`, `TicketDetail`, `CommentList`, `StatusBadge`
- **State:** React hooks + fetch; no global store needed for Core scope
- **Routing:** React Router — `/` list, `/tickets/:id` detail, `/tickets/new` create

## Backend Design

- **Layers:** routes → services → repository (SQLite)
- **Validation:** middleware using explicit rules per endpoint
- **State machine:** `canTransition(from, to)` + `VALID_TRANSITIONS` map
- **Errors:** consistent `{ error: string }` with appropriate HTTP status

## Database Design

See `data-model.md`. SQLite with foreign keys enabled. Indexes on `tickets.status` and `tickets.title` for filter/search.

## Validation Strategy

- Create: title, description, priority required; status defaults to `open`
- Update fields: partial updates allowed; validate enums if present
- Status change: separate endpoint `PATCH /api/tickets/:id/status` — only transition validation
- Comments: message required, min 1 char

## Error Handling Strategy

| Scenario | HTTP | Message |
|----------|------|---------|
| Not found | 404 | Resource not found |
| Validation | 422 | Field-level or summary error |
| Invalid transition | 400 | Invalid status transition from X to Y |
| Server error | 500 | Internal server error |

## Testing Strategy Link

See `test-strategy.md`. Priority: integration tests for every valid/invalid status transition.
