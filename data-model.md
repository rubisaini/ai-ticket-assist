# Data Model

## Entity: User (seeded only)

| Field | Type | Notes |
|-------|------|-------|
| id | INTEGER PK | Auto-increment |
| name | TEXT NOT NULL | |
| email | TEXT NOT NULL UNIQUE | |
| role | TEXT NOT NULL | e.g. `agent`, `admin` |

## Entity: Ticket

| Field | Type | Notes |
|-------|------|-------|
| id | INTEGER PK | Auto-increment |
| title | TEXT NOT NULL | |
| description | TEXT NOT NULL | |
| priority | TEXT NOT NULL | `low`, `medium`, `high` |
| status | TEXT NOT NULL | Default `open` |
| assigned_to | INTEGER FK → users.id | Nullable |
| created_by | INTEGER FK → users.id NOT NULL | |
| created_at | TEXT NOT NULL | ISO timestamp |
| updated_at | TEXT NOT NULL | ISO timestamp |

## Entity: Comment

| Field | Type | Notes |
|-------|------|-------|
| id | INTEGER PK | Auto-increment |
| ticket_id | INTEGER FK → tickets.id NOT NULL | CASCADE delete |
| message | TEXT NOT NULL | |
| created_by | INTEGER FK → users.id NOT NULL | |
| created_at | TEXT NOT NULL | ISO timestamp |

## Status State Machine

```
open         → in_progress, cancelled
in_progress  → resolved, cancelled
resolved     → closed
closed       → (terminal)
cancelled    → (terminal)
```

## Relationships

- User 1—* Ticket (created_by, assigned_to)
- Ticket 1—* Comment
- User 1—* Comment (created_by)
