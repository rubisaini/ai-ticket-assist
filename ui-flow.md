# UI Flow

## Screen: Ticket List (`/`)

1. User lands on ticket list
2. Sees table/cards: title, priority, status, assignee, updated date
3. Can type keyword in search box → filters title/description (debounced or on submit)
4. Can select status filter dropdown → filters by status
5. Clicks "New Ticket" → navigates to create form
6. Clicks a row → navigates to detail

## Screen: Create Ticket (`/tickets/new`)

1. Form: title, description, priority (select), assignee (select from users)
2. Submit → POST /api/tickets
3. On success → redirect to detail
4. On error → show inline error message

## Screen: Ticket Detail (`/tickets/:id`)

1. Shows all ticket fields
2. Edit mode or inline edit for title, description, priority, assignee
3. Status dropdown shows only **valid next statuses** from current state
4. Changing status → PATCH /api/tickets/:id/status
5. Invalid transition → show error banner
6. Comments section: list + add comment form
7. Back link to list

## Error States

- Loading spinner while fetching
- "Ticket not found" for 404
- Red banner for API errors (validation, transition)
- Empty state when no tickets match search/filter

## Status Badge Colors

| Status | Color |
|--------|-------|
| open | blue |
| in_progress | yellow |
| resolved | green |
| closed | gray |
| cancelled | red |
