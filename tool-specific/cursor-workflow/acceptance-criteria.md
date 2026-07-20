# Acceptance Criteria (Cursor Workflow)

Mirrors root `acceptance-criteria.md` — used as persistent context in Cursor.

## Core
- [x] Create ticket via UI
- [x] List tickets from database
- [x] Ticket detail view
- [x] Update fields and reassign
- [x] Add comments
- [x] Valid status transitions only
- [x] Keyword search + status filter
- [x] Data persists after restart
- [x] Backend validation
- [x] No secrets in repo
- [x] State machine integration tests pass

## State Machine Tests
- [x] open → in_progress, cancelled
- [x] in_progress → resolved, cancelled
- [x] resolved → closed
- [x] All invalid transitions return 400
