-- Seed data for Support Ticket Management System

INSERT OR IGNORE INTO users (id, name, email, role) VALUES
  (1, 'Alice Agent', 'alice@example.com', 'agent'),
  (2, 'Bob Agent', 'bob@example.com', 'agent'),
  (3, 'Carol Admin', 'carol@example.com', 'admin');

INSERT OR IGNORE INTO tickets (id, title, description, priority, status, assigned_to, created_by, created_at, updated_at) VALUES
  (1, 'Cannot reset password', 'User reports password reset email never arrives.', 'high', 'open', 2, 1, '2026-07-18T09:00:00.000Z', '2026-07-18T09:00:00.000Z'),
  (2, 'Dashboard loading slowly', 'Analytics dashboard takes over 30 seconds to load.', 'medium', 'in_progress', 1, 3, '2026-07-17T14:30:00.000Z', '2026-07-19T11:00:00.000Z'),
  (3, 'Export CSV broken', 'Export button returns empty file for large datasets.', 'low', 'resolved', 2, 1, '2026-07-15T08:00:00.000Z', '2026-07-20T10:00:00.000Z');

INSERT OR IGNORE INTO comments (id, ticket_id, message, created_by, created_at) VALUES
  (1, 1, 'Checked mail server logs — no bounce detected.', 2, '2026-07-18T10:00:00.000Z'),
  (2, 2, 'Profiling shows N+1 query on reports table.', 1, '2026-07-19T11:30:00.000Z'),
  (3, 3, 'Fix deployed to staging, awaiting verification.', 2, '2026-07-20T09:00:00.000Z');
