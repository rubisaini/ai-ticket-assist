# Specification

## Goal

Build a Support Ticket Management System demonstrating AI-assisted full-stack delivery with enforced ticket status lifecycle.

## Entities

### User (seeded)
id, name, email, role

### Ticket
id, title, description, priority (low|medium|high), status, assignedTo, createdBy, createdAt, updatedAt

### Comment
id, ticketId, message, createdBy, createdAt

## Features (Core)

1. Create ticket
2. List tickets
3. View ticket detail with comments
4. Update ticket fields (not status)
5. Change status via state machine
6. Add comments
7. Keyword search (title, description)
8. Filter by status

## API Endpoints

| Method | Path | Purpose |
|--------|------|---------|
| GET | /api/users | List users |
| GET | /api/tickets | List (q, status filters) |
| GET | /api/tickets/:id | Detail + comments |
| POST | /api/tickets | Create |
| PUT | /api/tickets/:id | Update fields |
| PATCH | /api/tickets/:id/status | Status transition |
| POST | /api/tickets/:id/comments | Add comment |

## Out of Scope (Stretch)

- Authentication
- User CRUD
- Pagination, sorting by priority
- Docker, CI, Swagger

## Success Criteria

All items in `acceptance-criteria.md` checked; integration tests green; README runnable from clean clone.
