# API Contract

Base URL: `http://localhost:3001/api`

## Users

### GET /users

**Purpose:** List seeded users (for assignee dropdown)

**Response 200:**
```json
[{ "id": 1, "name": "Alice Agent", "email": "alice@example.com", "role": "agent" }]
```

---

## Tickets

### GET /tickets

**Purpose:** List tickets with optional search and status filter

**Query:** `?q=keyword&status=open`

**Response 200:**
```json
[{
  "id": 1,
  "title": "Login issue",
  "description": "Cannot reset password",
  "priority": "high",
  "status": "open",
  "assignedTo": 2,
  "assignedToName": "Bob Agent",
  "createdBy": 1,
  "createdByName": "Alice Agent",
  "createdAt": "2026-07-20T10:00:00.000Z",
  "updatedAt": "2026-07-20T10:00:00.000Z"
}]
```

### GET /tickets/:id

**Purpose:** Ticket detail with comments

**Response 200:** Ticket object + `comments[]`

**Response 404:** `{ "error": "Ticket not found" }`

### POST /tickets

**Purpose:** Create ticket

**Request:**
```json
{
  "title": "string (required)",
  "description": "string (required)",
  "priority": "low|medium|high (required)",
  "assignedTo": 2,
  "createdBy": 1
}
```

**Response 201:** Created ticket

**Validation Rules:** title, description, priority required

**Error Responses:** 422 validation errors

### PUT /tickets/:id

**Purpose:** Update ticket fields (not status)

**Request:** Partial `{ title?, description?, priority?, assignedTo? }`

**Response 200:** Updated ticket

### PATCH /tickets/:id/status

**Purpose:** Change status via state machine

**Request:** `{ "status": "in_progress" }`

**Response 200:** Updated ticket

**Error Responses:**
- 400 `{ "error": "Invalid status transition from open to closed" }`
- 404 not found

---

## Comments

### POST /tickets/:id/comments

**Purpose:** Add comment to ticket

**Request:**
```json
{ "message": "string (required)", "createdBy": 1 }
```

**Response 201:** Created comment

**Error Responses:** 404, 422
