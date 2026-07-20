# Cursor Rules and Instructions

## .cursor/rules/project.mdc

Persistent rules loaded by Cursor for this project:

- Stack: Express + React + SQLite + TypeScript
- Status state machine is non-negotiable — see `src/server/stateMachine.ts`
- Never update status via PUT; use PATCH `/api/tickets/:id/status`
- Core scope only — no auth unless explicitly requested
- Parameterized SQL only (no string concatenation)
- Match existing patterns in repository.ts and validation.ts
- Update `ai-prompts/` when completing a lifecycle phase
- Do not commit `.env` or `*.db` files

## Workflow

1. Read `tool-specific/cursor-workflow/project-context.md` at session start
2. Check `tasks.md` for current phase
3. Implement against `spec.md` and `api-contract.md`
4. Run `npm test` after backend changes
5. Document prompts in appropriate `ai-prompts/*.md` file

## Iteration Pattern

- First AI output is a draft — always review against acceptance criteria
- Reject scope expansions (auth, pagination) unless Stretch is requested
- Prefer explicit endpoints over clever middleware for business rules
