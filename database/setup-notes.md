# Database Setup Notes

## Choice: SQLite

SQLite was chosen for zero external dependencies — evaluators can run `npm run db:setup` without installing PostgreSQL or Docker. Data persists in `database/tickets.db` across restarts.

## Files

| File | Purpose |
|------|---------|
| `schema.sql` | Tables, constraints, indexes |
| `seed.sql` | Sample users, tickets, comments |
| `setup.js` | Creates DB file, runs schema + seed |

## Setup

```bash
npm run db:setup
```

This creates `database/tickets.db` (gitignored). To reset:

```bash
rm database/tickets.db && npm run db:setup
```

## Environment

Optional `.env`:

```
DATABASE_PATH=./database/tickets.db
PORT=3001
```

Default path is `./database/tickets.db` relative to project root.

## Schema Highlights

- Foreign keys enabled (`PRAGMA foreign_keys = ON`)
- Status and priority enforced via CHECK constraints
- Comments cascade delete when ticket is deleted
