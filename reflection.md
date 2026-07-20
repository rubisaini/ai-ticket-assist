# Reflection

## What I Built

A Support Ticket Management System with React frontend, Express REST API, and SQLite database. Users can manage tickets through a strict status lifecycle, add comments, search by keyword, and filter by status. The signature piece is the enforced state machine with integration tests proving every valid and invalid transition.

## How I Used AI (across the lifecycle)

| Phase | How AI helped | My contribution |
|-------|---------------|-----------------|
| Requirements | Drafted analysis from exercise brief | Added assumptions, rejected scope creep |
| Design | Proposed API contract and schema | Insisted on separate status endpoint |
| Implementation | Generated boilerplate, routes, UI | Reviewed state machine logic, validated SQL |
| Testing | Generated full transition test matrix | Fixed DB isolation issue |
| Debugging | Suggested test DB separation | Verified fix with repeated runs |
| Review | Gap analysis vs acceptance criteria | Rejected auth/ORM suggestions |
| Documentation | README, prompt history, reflection | Edited for honesty and specificity |

## What AI Helped With Most

- **Speed on boilerplate** — Express routes, React page structure, Vitest setup
- **Test matrix completeness** — AI listed all 11 transition cases without missing any
- **Documentation structure** — Assessment artifact templates filled consistently
- **Debugging hypotheses** — Quickly identified singleton DB as flaky test cause

## What AI Got Wrong

- Suggested allowing status updates via PUT with middleware — weaker than dedicated endpoint
- Proposed pagination and auth as "quick wins" — out of Core scope
- Recommended TanStack Query and Prisma — unnecessary complexity for this project size
- Initial test setup shared production DB — required manual fix

## How I Validated AI Output

- Ran `npm test` after every backend change
- Cross-checked API responses against `api-contract.md`
- Manually tested invalid transitions in browser
- Reviewed generated SQL for parameterization
- Verified README steps from clean clone

## What I Would Improve Next

1. Add component tests for status dropdown behavior
2. Extract shared transition map to a single package instead of mirroring in frontend
3. Improve UI with a component library (still keeping it simple)
4. Add Stretch features: auth, pagination, OpenAPI docs
5. CI workflow to run tests on push

## Reusable Workflow

- **Persistent context:** `tool-specific/cursor-workflow/project-context.md` + `.cursor/rules/`
- **Prompt history by phase:** `ai-prompts/planning.md` through `documentation.md`
- **Spec-driven:** Design docs before code; tests before UI for critical logic
- **Review ritual:** Ask AI to check against acceptance criteria before marking done
