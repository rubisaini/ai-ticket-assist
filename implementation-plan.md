# Implementation Plan

## Overview

Build a monorepo-style project: Express API + React SPA + SQLite, developed AI-assisted in Cursor with spec-driven documents and iterative prompts.

## Task Breakdown

| # | Task | Status |
|---|------|--------|
| 1 | Requirements analysis and acceptance criteria | Done |
| 2 | Data model and API contract | Done |
| 3 | Database schema, migration, seed script | Done |
| 4 | Backend: routes, validation, state machine | Done |
| 5 | Integration tests for state machine | Done |
| 6 | Frontend: list, detail, create, edit, comments | Done |
| 7 | Search and status filter | Done |
| 8 | Error handling in UI | Done |
| 9 | Documentation and prompt history | Done |

## Milestones

1. **M1 — Backend + DB** — API returns seeded tickets, state machine enforced
2. **M2 — Tests** — Integration tests green
3. **M3 — Frontend** — Full CRUD flow working end-to-end
4. **M4 — Artifacts** — All lifecycle docs and prompt history complete

## AI Usage Plan

| Phase | AI role | My role |
|-------|---------|---------|
| Requirements | Draft breakdown from exercise brief | Review, add assumptions and edge cases |
| Design | Propose API contract and schema | Approve transitions, field names |
| Implementation | Generate boilerplate and handlers | Review state machine logic, validate |
| Testing | Generate test matrix for transitions | Run tests, fix failures |
| Debugging | Explain errors, suggest fixes | Verify root cause before applying |
| Review | Spot gaps vs acceptance criteria | Accept/reject with reasoning |

## Risks

| Risk | Mitigation |
|------|------------|
| AI generates wrong state transitions | Explicit transition map in code + integration tests |
| Over-scoping Stretch features | Strict Core-only scope |
| Shallow prompt history | Document prompts per lifecycle phase as we go |

## Mitigation

- State machine as single source of truth in `src/server/stateMachine.ts`
- Test-first for transitions before wiring UI
- Keep `ai-prompts/` updated after each major phase
