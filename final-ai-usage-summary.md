# Final AI Usage Summary

## Tool

**Cursor** (Agent mode) — primary AI assistant for entire exercise.

## Lifecycle Coverage

| Activity | Artifact | Prompts documented |
|----------|----------|-------------------|
| Requirement analysis | requirements-analysis.md | ai-prompts/planning.md |
| Planning | implementation-plan.md | ai-prompts/planning.md |
| Design | design-notes.md, api-contract.md, data-model.md | ai-prompts/design.md |
| Implementation | src/, client/ | ai-prompts/implementation.md |
| Testing | tests/, test-results.md | ai-prompts/testing.md |
| Debugging | debugging-notes.md | ai-prompts/debugging.md |
| Code review | code-review-notes.md | ai-prompts/code-review.md |
| Documentation | README, reflection | ai-prompts/documentation.md |

## Key Decisions (human-owned)

1. SQLite over PostgreSQL — simpler evaluator setup
2. Separate PATCH endpoint for status — clearer enforcement
3. Core-only scope — no Stretch features
4. Integration tests over unit tests — per exercise requirements
5. Rejected ORM and state management libraries — kept stack minimal

## Responsible AI Practices

- No secrets committed
- Fictional seed data only
- Reviewed all generated code before accepting
- Documented rejected suggestions with reasoning
- Honest reflection on AI mistakes

## Outcome

Working full-stack app with 13 passing integration tests, complete lifecycle artifacts, and traceable prompt history from requirements through reflection.
