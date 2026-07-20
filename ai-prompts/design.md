# Prompt History — Design Phase

## Prompt 1: Data model and API contract

**Prompt:**
> Design the data model and REST API for Core features. Status changes must use a separate endpoint enforced by a state machine. Document in data-model.md and api-contract.md.

**AI response summary:**
- Three entities: User, Ticket, Comment
- `PATCH /api/tickets/:id/status` for transitions only
- `PUT /api/tickets/:id` for field updates (no status)
- Transition map matching exercise spec

**Accepted:**
- Separate status endpoint (key design decision)
- CHECK constraints in SQLite schema
- Join queries for assignee/creator names

**Changed:**
- Used snake_case in DB, camelCase in API responses

**Rejected:**
- AI suggested allowing status update via PUT with middleware — rejected in favor of explicit separate endpoint for clearer enforcement and testing

---

## Prompt 2: UI flow

**Prompt:**
> Document ui-flow.md. Status dropdown should only show valid next statuses from current state.

**AI response summary:**
- Three screens: list, create, detail
- Detail page: edit fields, change status, comments
- Error states and badge colors

**Accepted:**
- Frontend mirrors backend transition map via `getValidNextStatuses()`
- Terminal state message when no transitions available

**Changed:**
- Added success banner for positive feedback (not just errors)

**Rejected:**
- None

---

## Prompt 3: Test strategy

**Prompt:**
> Write test-strategy.md focused on integration tests for all valid and invalid state transitions.

**AI response summary:**
- 11 transition test cases + 2 edge cases
- In-memory/isolated test DB approach
- Documented what is NOT covered (E2E, unit tests) with rationale

**Accepted:**
- Full transition matrix
- 404 and 422 edge cases

**Changed:**
- None

**Rejected:**
- None
