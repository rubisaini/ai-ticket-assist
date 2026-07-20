# Test Strategy

## Test Scope

Core mandatory tier: **integration tests** proving the status state machine.

## Unit Tests

Not in Core scope. State machine logic is thin enough to cover via integration tests.

## Component Tests

Not in Core scope. Manual UI verification documented in README.

## API / Integration Tests

Location: `tests/stateMachine.test.ts`

| Test case | Expected |
|-----------|----------|
| open → in_progress | 200, status updated |
| in_progress → resolved | 200 |
| resolved → closed | 200 |
| open → cancelled | 200 |
| in_progress → cancelled | 200 |
| open → resolved | 400 |
| open → closed | 400 |
| in_progress → open | 400 |
| resolved → in_progress | 400 |
| closed → open | 400 |
| cancelled → in_progress | 400 |

Uses in-memory SQLite database per test run (separate test DB file).

## Edge Case Tests

Covered within integration suite:
- Transition on non-existent ticket → 404
- Invalid status value in body → 422

## Tests Not Covered (and why)

- Frontend component tests — Core scope prioritizes state machine integration tests
- E2E browser tests — manual demo sufficient for assessment timeline
- Load/performance tests — out of scope for mini project
