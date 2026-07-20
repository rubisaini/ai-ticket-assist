# Acceptance Criteria

## Core

- [x] User can create a ticket via the UI
- [x] User can view all tickets from the database
- [x] User can open a ticket detail view
- [x] User can update ticket fields and reassign
- [x] User can add comments
- [x] Status changes only through valid transitions; invalid ones rejected
- [x] Keyword search and status filter work
- [x] Data remains available after restart
- [x] Backend validation prevents invalid records
- [x] No secrets committed to the repo
- [x] State-machine integration tests pass

## Validation

- [x] Title required on create (min 1 char)
- [x] Description required on create
- [x] Priority must be low | medium | high
- [x] Status must be valid enum
- [x] Invalid transitions return HTTP 400

## Error Handling

- [x] API returns structured JSON errors `{ error: string }`
- [x] UI shows API error messages to user
- [x] 404 for missing ticket/comment resources

## Testing

- [x] Integration tests: all valid transitions succeed
- [x] Integration tests: all invalid transitions rejected with 400

## Documentation

- [x] README with setup and run instructions
- [x] Database setup script and seed data
- [x] Full prompt history in `ai-prompts/`
- [x] Lifecycle artifacts in repository root
