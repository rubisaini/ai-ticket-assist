# Prompt History — Implementation Phase

## Prompt 1: Database setup

**Prompt:**
> Create SQLite schema, seed data, and setup script. Include 3 users, 3 tickets, 3 comments. Enable foreign keys.

**AI response summary:**
- `schema.sql`, `seed.sql`, `setup.js`
- Indexes on status and title for search/filter

**Accepted:**
- Full schema with CHECK constraints
- Realistic seed data for demo

**Changed:**
- setup.js deletes existing DB before recreate for clean reset

**Rejected:**
- None

---

## Prompt 2: State machine module

**Prompt:**
> Implement stateMachine.ts as single source of truth. Export canTransition, getValidNextStatuses, formatTransitionError.

**AI response summary:**
```typescript
const VALID_TRANSITIONS = {
  open: ['in_progress', 'cancelled'],
  in_progress: ['resolved', 'cancelled'],
  resolved: ['closed'],
  closed: [],
  cancelled: [],
};
```

**Accepted:**
- Entire module as generated
- Used in both routes.ts and frontend api.ts (mirrored for UI)

**Changed:**
- Exported VALID_TRANSITIONS for test reference

**Rejected:**
- None

---

## Prompt 3: Backend API

**Prompt:**
> Implement Express API: repository layer, validation, routes per api-contract.md. Return structured { error } JSON.

**AI response summary:**
- Layered architecture: routes → validation → repository
- ValidationError class with 422 status
- 400 for invalid transitions, 404 for missing resources

**Accepted:**
- Repository with JOIN queries for user names
- Partial update support on PUT

**Changed:**
- Default createdBy to 1 when not provided

**Rejected:**
- AI suggested generic ORM — kept better-sqlite3 direct queries for simplicity

---

## Prompt 4: React frontend

**Prompt:**
> Build React SPA with list (search + filter), create form, detail page with edit, status change, and comments. Proxy /api to backend.

**AI response summary:**
- Vite + React Router
- TicketListPage, TicketCreatePage, TicketDetailPage
- ErrorBanner component for API errors

**Accepted:**
- All three pages and shared components
- Status dropdown limited to valid next statuses

**Changed:**
- Inline styles instead of CSS framework to minimize dependencies

**Rejected:**
- AI suggested TanStack Query — overkill for Core scope; used useEffect + fetch
