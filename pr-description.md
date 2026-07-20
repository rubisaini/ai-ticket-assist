# PR Description

## Summary

Implements the Core Support Ticket Management System for the AI Capability Exercise — a full-stack app with React frontend, Express API, SQLite persistence, and integration tests for the ticket status state machine.

## Features Implemented

- Create, list, view, and update support tickets
- Add comments to tickets
- Enforced status state machine (Open → In Progress → Resolved → Closed, with Cancelled path)
- Keyword search and status filter
- Seeded users for assignee selection
- Meaningful error states for validation and invalid transitions

## Technical Changes

- **Backend:** Express + TypeScript + better-sqlite3
- **Frontend:** React + Vite + React Router
- **Database:** SQLite with schema.sql, seed.sql, setup.js
- **Tests:** 13 integration tests for state machine (vitest + supertest)

## Database Changes

- New tables: `users`, `tickets`, `comments`
- CHECK constraints on priority and status enums
- Foreign keys with CASCADE on comments
- Seed: 3 users, 3 tickets, 3 comments

## Testing Done

- `npm test` — 13/13 integration tests pass
- Manual UI walkthrough of create, edit, status change, search, filter, comments
- Verified data persists after server restart

## AI Usage Summary

- Cursor used for requirements analysis, API design, implementation, tests, debugging, review, and documentation
- Full prompt history in `ai-prompts/`
- Persistent context in `tool-specific/cursor-workflow/`

## Screenshots / Demo Notes

1. Start: `npm install && npm run db:setup && npm run dev`
2. Open http://localhost:5173 — see seeded tickets
3. Create new ticket, change status through valid transitions
4. Try invalid transition — error banner appears
5. Search "password", filter by "open"

## Known Limitations

- No authentication (Core scope)
- No user management UI (seeded users only)
- No pagination or priority/assignee filter (Stretch)
- Inline styles instead of design system

## Future Improvements

- Stretch: auth, user CRUD, pagination, Swagger, Docker CI
- Component tests for React pages
- E2E tests with Playwright
