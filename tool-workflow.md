# AI Tool Workflow

## Primary AI Tool Used

**Cursor** (Agent mode) — used across the full software development lifecycle for this Support Ticket Management System assessment.

## How I Provide Project Context to the Tool

1. **Initial brief** — Pasted the full assessment requirements document as the opening prompt so the AI understood scope, Core vs Stretch, and required repository structure.
2. **Persistent docs** — Created `tool-specific/cursor-workflow/` with `project-context.md`, `spec.md`, `tasks.md`, and `acceptance-criteria.md` so context survives across sessions.
3. **Cursor rules** — Added `.cursor/rules/project.mdc` with stack, conventions, and state-machine rules.
4. **Reference artifacts** — Pointed the AI at `api-contract.md`, `data-model.md`, and `test-strategy.md` before implementation.

## Requirement Analysis

- Shared the exercise brief and asked the AI to draft `requirements-analysis.md`.
- Reviewed output: added assumptions (no auth in Core, default createdBy), edge cases, and clarifying questions.
- Rejected AI suggestion to include user CRUD UI — not in Core scope.

## Planning and Design

- Used AI to propose monorepo structure (Express + React + SQLite).
- Iterated on API contract: separated `PATCH /status` from field updates to enforce state machine at a dedicated endpoint.
- Approved SQLite over PostgreSQL for simpler evaluator setup.

## Code Generation

- AI generated boilerplate: Express routes, repository layer, React pages.
- I directed implementation order: DB → state machine → tests → API → frontend.
- Accepted generated validation and repository patterns; adjusted error status codes (400 for transitions, 422 for validation).

## Validating AI-Generated Code

- Ran `npm test` after state machine implementation.
- Manually tested invalid transitions in UI.
- Cross-checked API responses against `api-contract.md`.
- Verified seed data loads and persists after restart.

## Testing

- Asked AI to generate integration test matrix covering all valid/invalid transitions from the spec.
- Ran tests locally; fixed test DB isolation (separate `test-tickets.db` file).
- All 13 integration tests pass.

## Debugging

- When tests failed due to shared DB connection, AI suggested `initTestDb()` with isolated file — accepted after verifying no production data impact.
- See `debugging-notes.md` for details.

## Code Review

- Asked AI to review implementation against acceptance criteria.
- AI flagged missing frontend error display for status transitions — already implemented via `ErrorBanner`.
- Confirmed no secrets in repo (.env.example only).

## Information I Avoid Sharing

- No real API keys, passwords, or production credentials.
- No internal company URLs or customer data.
- Used fictional seed users (`alice@example.com`, etc.).

## Reuse in a Real Project

1. Start with requirements doc + acceptance criteria in repo before coding.
2. Maintain `ai-prompts/` per lifecycle phase for team traceability.
3. Use Cursor rules for stack conventions and non-negotiable business rules (e.g. state machine).
4. Test-first for critical business logic before UI wiring.
5. Review and reject AI suggestions that expand scope beyond agreed MVP.
