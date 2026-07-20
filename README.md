# Support Ticket Management System

AI Capability Exercise — Core implementation with React frontend, Express API, and SQLite persistence.

## Prerequisites

- Node.js 20 or later
- npm 9+

## Quick Start

```bash
# Install dependencies
npm install

# Create database with schema and seed data
npm run db:setup

# Start API (port 3001) and frontend (port 5173)
npm run dev
```

Open **http://localhost:5173** in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run db:setup` | Create SQLite DB, run schema + seed |
| `npm run dev` | Start API and frontend concurrently |
| `npm run dev:server` | API only (port 3001) |
| `npm run dev:client` | Frontend only (port 5173) |
| `npm test` | Run integration tests |
| `npm run build` | Build frontend and compile server |

## Architecture

```
React (Vite)  →  Express API  →  SQLite
  :5173            :3001         database/tickets.db
```

## Features (Core)

- Create, list, view, and update tickets
- Add comments
- Status state machine:
  - Open → In Progress → Resolved → Closed
  - Open / In Progress → Cancelled
- Keyword search and status filter
- Backend validation and error handling
- Integration tests for all transitions

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /api/users | List seeded users |
| GET | /api/tickets | List tickets (`?q=&status=`) |
| GET | /api/tickets/:id | Ticket detail + comments |
| POST | /api/tickets | Create ticket |
| PUT | /api/tickets/:id | Update fields |
| PATCH | /api/tickets/:id/status | Change status |
| POST | /api/tickets/:id/comments | Add comment |

## Testing

```bash
npm test
```

13 integration tests verify state machine rules. See `test-results.md`.

## Reset Database

```bash
rm database/tickets.db && npm run db:setup
```

## Environment Variables

Copy `.env.example` to `.env` (optional):

```
PORT=3001
DATABASE_PATH=./database/tickets.db
```

## Project Structure

```
├── client/                 # React frontend
├── src/server/             # Express API
├── database/               # Schema, seed, setup
├── tests/                  # Integration tests
├── ai-prompts/             # Prompt history by phase
├── tool-specific/cursor-workflow/  # Cursor context
├── requirements-analysis.md
├── acceptance-criteria.md
├── tool-workflow.md
├── reflection.md
└── README.md
```

## Troubleshooting

**"Database not found"** — Run `npm run db:setup` first.

**Port in use** — Change `PORT` in `.env` or stop conflicting process.

**Tests fail** — Ensure no other process holds `database/test-tickets.db`.

## Assessment Artifacts

This repository includes full lifecycle documentation for the AI Capability Exercise:

- Requirement analysis, design notes, API contract
- Implementation plan and test strategy
- Prompt history in `ai-prompts/`
- Debugging notes, code review, reflection
- Cursor workflow in `tool-specific/cursor-workflow/`

## License

Assessment submission — internal use.
