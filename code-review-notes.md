# Code Review Notes

## AI-Assisted Review Summary

Asked Cursor to review implementation against `acceptance-criteria.md` and exercise requirements. Review covered:
- State machine enforcement (backend + frontend)
- Input validation on all write endpoints
- Error handling consistency
- No secrets in repository
- Test coverage for transitions

## My Review Observations

1. **State machine** — Correctly isolated in `stateMachine.ts`; routes delegate to `canTransition()`. Frontend mirrors rules so UI only offers valid options.
2. **Validation** — Separate `ValidationError` with 422; transitions use 400. Clear distinction.
3. **SQL** — All queries parameterized; no injection risk.
4. **Separation of concerns** — Status update on dedicated PATCH endpoint prevents accidental bypass.
5. **Missing Stretch** — Intentionally out of scope; Core is complete.

## Changes Made After Review

- Added `.gitignore` entries for `*.db` files
- Added `.env.example` (no real secrets)
- Added success feedback in UI (not only errors)
- Documented test isolation fix in debugging-notes.md

## Suggestions Rejected (and why)

| Suggestion | Reason |
|------------|--------|
| Add JWT authentication | Stretch feature; would reduce time for lifecycle artifacts |
| Use Prisma ORM | Adds dependency; better-sqlite3 sufficient for Core |
| Add TanStack Query | Over-engineering for simple fetch patterns |
| Allow status update via PUT | Weakens state machine enforcement; separate endpoint is clearer |
| Auto-create DB on startup | Hides setup step; explicit `db:setup` better for evaluators |
