# Prompt History — Debugging Phase

## Prompt 1: Test database isolation

**Prompt:**
> Integration tests are flaky when run in parallel — they share the same SQLite connection. How should I fix this?

**AI response summary:**
- Suggested `initTestDb(customPath)` that creates fresh DB per test suite
- `resetDb()` to close connection between runs
- `vitest.config.ts` with `fileParallelism: false`

**Accepted:**
- All three fixes

**Changed:**
- Test DB path: `database/test-tickets.db` (gitignored via *.db pattern)

**Rejected:**
- In-memory `:memory:` DB — rejected because setup script path assumptions differ; file-based test DB is more predictable

---

## Prompt 2: Database not found on first run

**Prompt:**
> API throws "Database not found" when starting server before db:setup.

**AI response summary:**
- Clear error message directing user to run `npm run db:setup`
- Documented in README prerequisites

**Accepted:**
- Error message in getDb()
- README setup steps

**Changed:**
- None

**Rejected:**
- Auto-create DB on startup — rejected to keep setup explicit and reproducible
