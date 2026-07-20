# Requirement Analysis

## Selected Project Option

Support Ticket Management System — Core (mandatory)

## My Understanding (in your own words)

Internal support teams need a lightweight ticket tracker. Users (pre-seeded, no user-management UI) create tickets with title, description, and priority. Tickets move through a strict lifecycle: Open → In Progress → Resolved → Closed, with cancellation allowed from Open or In Progress. Users can assign tickets, add comments, search by keyword, and filter by status. All data must persist across restarts. The backend must reject invalid status transitions and invalid input; the UI must surface those errors clearly.

## Functional Requirements

| ID | Requirement |
|----|-------------|
| FR-1 | Create ticket with title, description, priority |
| FR-2 | List all tickets from database |
| FR-3 | View single ticket with comments |
| FR-4 | Update ticket fields (title, description, priority, assignee) |
| FR-5 | Change status only via valid state-machine transitions |
| FR-6 | Add comments to a ticket |
| FR-7 | Keyword search across title and description |
| FR-8 | Filter tickets by status |
| FR-9 | Seed users (no user CRUD UI) |

## Non-Functional Requirements

- Data survives application restart (SQLite file persistence)
- Backend validates all required fields
- Meaningful error messages in API and UI
- README with clear local setup steps
- No secrets committed to repository
- Integration tests prove state-machine rules

## Assumptions

- Single-tenant internal tool; no authentication in Core
- `createdBy` defaults to first seeded user when not specified
- Priority values: `low`, `medium`, `high`
- Status values: `open`, `in_progress`, `resolved`, `closed`, `cancelled`
- Timestamps stored as ISO 8601 strings in UTC

## Clarifications (questions for a product owner)

1. Should cancelled tickets be reopenable? **Assumed no** — not in state machine.
2. Can assignee be cleared (unassigned)? **Assumed yes** — nullable `assignedTo`.
3. Who can change status — anyone or only assignee? **Assumed anyone** for Core simplicity.

## Edge Cases

- Empty search query returns all tickets (with optional status filter)
- Invalid status transition returns 400 with clear message
- Updating non-existent ticket returns 404
- Comment on non-existent ticket returns 404
- Required field missing on create/update returns 422
- Invalid priority or status enum returns 422
- Concurrent updates: last write wins (acceptable for Core)
