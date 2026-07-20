import { getDb } from './db';
import {
  Comment,
  CreateCommentInput,
  CreateTicketInput,
  Ticket,
  TicketDetail,
  TicketStatus,
  UpdateTicketInput,
  User,
} from './types';

interface TicketRow {
  id: number;
  title: string;
  description: string;
  priority: string;
  status: string;
  assigned_to: number | null;
  assigned_to_name: string | null;
  created_by: number;
  created_by_name: string;
  created_at: string;
  updated_at: string;
}

function mapTicket(row: TicketRow): Ticket {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    priority: row.priority as Ticket['priority'],
    status: row.status as Ticket['status'],
    assignedTo: row.assigned_to,
    assignedToName: row.assigned_to_name,
    createdBy: row.created_by,
    createdByName: row.created_by_name,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

const TICKET_SELECT = `
  SELECT
    t.id, t.title, t.description, t.priority, t.status,
    t.assigned_to, au.name AS assigned_to_name,
    t.created_by, cu.name AS created_by_name,
    t.created_at, t.updated_at
  FROM tickets t
  JOIN users cu ON cu.id = t.created_by
  LEFT JOIN users au ON au.id = t.assigned_to
`;

export function listUsers(): User[] {
  const db = getDb();
  return db
    .prepare('SELECT id, name, email, role FROM users ORDER BY name')
    .all() as User[];
}

export function listTickets(q?: string, status?: string): Ticket[] {
  const db = getDb();
  const conditions: string[] = [];
  const params: unknown[] = [];

  if (q && q.trim()) {
    conditions.push('(t.title LIKE ? OR t.description LIKE ?)');
    const term = `%${q.trim()}%`;
    params.push(term, term);
  }
  if (status && status.trim()) {
    conditions.push('t.status = ?');
    params.push(status.trim());
  }

  const where =
    conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const sql = `${TICKET_SELECT} ${where} ORDER BY t.updated_at DESC`;

  return (db.prepare(sql).all(...params) as TicketRow[]).map(mapTicket);
}

export function getTicketById(id: number): TicketDetail | null {
  const db = getDb();
  const row = db.prepare(`${TICKET_SELECT} WHERE t.id = ?`).get(id) as
    | TicketRow
    | undefined;

  if (!row) return null;

  const comments = db
    .prepare(
      `SELECT c.id, c.ticket_id AS ticketId, c.message, c.created_by AS createdBy,
              u.name AS createdByName, c.created_at AS createdAt
       FROM comments c
       JOIN users u ON u.id = c.created_by
       WHERE c.ticket_id = ?
       ORDER BY c.created_at ASC`
    )
    .all(id) as Comment[];

  return { ...mapTicket(row), comments };
}

export function createTicket(input: CreateTicketInput): Ticket {
  const db = getDb();
  const now = new Date().toISOString();

  const result = db
    .prepare(
      `INSERT INTO tickets (title, description, priority, status, assigned_to, created_by, created_at, updated_at)
       VALUES (?, ?, ?, 'open', ?, ?, ?, ?)`
    )
    .run(
      input.title,
      input.description,
      input.priority,
      input.assignedTo ?? null,
      input.createdBy ?? 1,
      now,
      now
    );

  return getTicketById(result.lastInsertRowid as number)!;
}

export function updateTicket(
  id: number,
  input: UpdateTicketInput
): Ticket | null {
  const db = getDb();
  const existing = getTicketById(id);
  if (!existing) return null;

  const fields: string[] = [];
  const values: unknown[] = [];

  if (input.title !== undefined) {
    fields.push('title = ?');
    values.push(input.title);
  }
  if (input.description !== undefined) {
    fields.push('description = ?');
    values.push(input.description);
  }
  if (input.priority !== undefined) {
    fields.push('priority = ?');
    values.push(input.priority);
  }
  if (input.assignedTo !== undefined) {
    fields.push('assigned_to = ?');
    values.push(input.assignedTo);
  }

  if (fields.length === 0) return existing;

  fields.push('updated_at = ?');
  values.push(new Date().toISOString());
  values.push(id);

  db.prepare(`UPDATE tickets SET ${fields.join(', ')} WHERE id = ?`).run(
    ...values
  );

  return getTicketById(id);
}

export function updateTicketStatus(
  id: number,
  status: TicketStatus
): Ticket | null {
  const db = getDb();
  const existing = getTicketById(id);
  if (!existing) return null;

  const now = new Date().toISOString();
  db.prepare(
    'UPDATE tickets SET status = ?, updated_at = ? WHERE id = ?'
  ).run(status, now, id);

  return getTicketById(id);
}

export function addComment(
  ticketId: number,
  input: CreateCommentInput
): Comment | null {
  const db = getDb();
  const ticket = getTicketById(ticketId);
  if (!ticket) return null;

  const now = new Date().toISOString();
  const result = db
    .prepare(
      `INSERT INTO comments (ticket_id, message, created_by, created_at)
       VALUES (?, ?, ?, ?)`
    )
    .run(ticketId, input.message, input.createdBy ?? 1, now);

  db.prepare('UPDATE tickets SET updated_at = ? WHERE id = ?').run(
    now,
    ticketId
  );

  const comment = db
    .prepare(
      `SELECT c.id, c.ticket_id AS ticketId, c.message, c.created_by AS createdBy,
              u.name AS createdByName, c.created_at AS createdAt
       FROM comments c
       JOIN users u ON u.id = c.created_by
       WHERE c.id = ?`
    )
    .get(result.lastInsertRowid) as Comment;

  return comment;
}

export function getTicketStatus(id: number): TicketStatus | null {
  const db = getDb();
  const row = db
    .prepare('SELECT status FROM tickets WHERE id = ?')
    .get(id) as { status: string } | undefined;
  return row ? (row.status as TicketStatus) : null;
}
