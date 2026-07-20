# Prompt History — Planning Phase

## Prompt 1: Kickoff with full requirements

**Prompt:**
> This is the requirement with all the guidance — please start carefully and share clean prompt history for git repo evaluation. [Full JS AI Capability Exercise document pasted]

**AI response summary:**
- Acknowledged empty repo
- Proposed Support Ticket Management System (Core)
- Planned stack: React + Vite, Express + TypeScript, SQLite
- Outlined repository structure matching assessment template

**Accepted:**
- Monorepo with npm workspaces
- SQLite for zero-dependency local setup
- Phased approach: docs → backend → tests → frontend → prompt history

**Changed:**
- Used repo root (`ai-ticket-assist`) instead of nested `ai-practical-assessment/` folder since workspace already named appropriately

**Rejected:**
- N/A (initial planning)

---

## Prompt 2: Requirements breakdown

**Prompt:**
> Draft requirements-analysis.md from the exercise brief. Include assumptions and edge cases for the status state machine.

**AI response summary:**
- Produced functional/non-functional requirements table
- Listed assumptions: no auth, default createdBy=1, terminal states for closed/cancelled
- Edge cases: empty search, 404s, invalid transitions

**Accepted:**
- Requirement IDs and structure
- Assumption that cancelled tickets cannot be reopened

**Changed:**
- Added explicit clarification questions section for product owner

**Rejected:**
- AI initially suggested pagination in Core — removed as Stretch-only

---

## Prompt 3: Implementation plan

**Prompt:**
> Create implementation-plan.md with task breakdown, milestones, AI usage plan, and risks.

**AI response summary:**
- 9-task breakdown with M1–M4 milestones
- Risk table: wrong transitions, scope creep, shallow prompt history

**Accepted:**
- Test-first for state machine before UI
- Single source of truth in `stateMachine.ts`

**Changed:**
- None

**Rejected:**
- None
