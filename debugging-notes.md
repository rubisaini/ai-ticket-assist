# Debugging Notes

## Issue 1: Flaky integration tests

### Problem
Tests intermittently failed when run in parallel — status from one test leaked into another.

### How I Investigated
- Ran `npm test` multiple times; failures were non-deterministic
- Noticed all tests used same `getDb()` singleton and production DB path

### How AI Helped
Suggested isolated test database via `initTestDb(TEST_DB_PATH)` and `fileParallelism: false` in Vitest config.

### What I Validated
- Confirmed test DB is separate file (`database/test-tickets.db`)
- Confirmed `resetDb()` closes connection in afterAll
- Ran tests 5 times — all green

### Final Fix
- Added `initTestDb()` in `src/server/db.ts`
- Test suite uses dedicated path, cleaned up after run
- Vitest `fileParallelism: false`

---

## Issue 2: Database not found on first API start

### Problem
Starting server without running `db:setup` threw unclear error.

### How I Investigated
- Deleted `tickets.db` and started server
- Observed stack trace from better-sqlite3

### How AI Helped
Suggested user-friendly error message in `getDb()` pointing to setup command.

### What I Validated
- Error message displays: `Run "npm run db:setup" first`
- README documents setup order

### Final Fix
- Explicit check in `getDb()` with actionable message
- README prerequisites section
