import { FormEvent, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  TicketDetail,
  TicketStatus,
  ticketsApi,
  usersApi,
  User,
  getValidNextStatuses,
  formatStatus,
} from './api';
import { ErrorBanner, Loading, PriorityBadge, StatusBadge } from './components';

export function TicketDetailPage() {
  const { id } = useParams<{ id: string }>();
  const ticketId = Number(id);

  const [ticket, setTicket] = useState<TicketDetail | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [assignedTo, setAssignedTo] = useState('');
  const [newStatus, setNewStatus] = useState<TicketStatus | ''>('');
  const [comment, setComment] = useState('');

  function loadTicket() {
    setLoading(true);
    setError('');
    Promise.all([ticketsApi.get(ticketId), usersApi.list()])
      .then(([t, u]) => {
        setTicket(t);
        setUsers(u);
        setTitle(t.title);
        setDescription(t.description);
        setPriority(t.priority);
        setAssignedTo(t.assignedTo ? String(t.assignedTo) : '');
        setNewStatus('');
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadTicket();
  }, [ticketId]);

  async function handleUpdate(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await ticketsApi.update(ticketId, {
        title,
        description,
        priority,
        assignedTo: assignedTo ? Number(assignedTo) : null,
      });
      setSuccess('Ticket updated.');
      loadTicket();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed');
    }
  }

  async function handleStatusChange(e: FormEvent) {
    e.preventDefault();
    if (!newStatus) return;
    setError('');
    setSuccess('');
    try {
      await ticketsApi.updateStatus(ticketId, newStatus);
      setSuccess(`Status changed to ${formatStatus(newStatus)}.`);
      loadTicket();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status change failed');
    }
  }

  async function handleAddComment(e: FormEvent) {
    e.preventDefault();
    if (!comment.trim()) return;
    setError('');
    setSuccess('');
    try {
      await ticketsApi.addComment(ticketId, { message: comment, createdBy: 1 });
      setComment('');
      setSuccess('Comment added.');
      loadTicket();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add comment');
    }
  }

  if (loading) return <Loading />;
  if (!ticket) {
    return (
      <div>
        <Link to="/">← Back</Link>
        <ErrorBanner message={error || 'Ticket not found'} />
      </div>
    );
  }

  const nextStatuses = getValidNextStatuses(ticket.status);

  return (
    <div>
      <Link to="/" style={{ color: '#2563eb' }}>
        ← Back to list
      </Link>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 16 }}>
        <h1 style={{ margin: 0 }}>#{ticket.id} {ticket.title}</h1>
        <StatusBadge status={ticket.status} />
        <PriorityBadge priority={ticket.priority} />
      </div>

      <p style={{ color: '#6b7280', fontSize: 14 }}>
        Created by {ticket.createdByName} · {new Date(ticket.createdAt).toLocaleString()}
      </p>

      <ErrorBanner message={error} />
      {success && (
        <div
          style={{
            background: '#f0fdf4',
            border: '1px solid #bbf7d0',
            color: '#15803d',
            padding: '12px 16px',
            borderRadius: 6,
            marginBottom: 16,
          }}
        >
          {success}
        </div>
      )}

      <section style={{ marginBottom: 32 }}>
        <h2>Edit Ticket</h2>
        <form onSubmit={handleUpdate} style={{ maxWidth: 560 }}>
          <label style={{ display: 'block', marginBottom: 12 }}>
            Title
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ display: 'block', width: '100%', padding: 8, marginTop: 4 }}
            />
          </label>
          <label style={{ display: 'block', marginBottom: 12 }}>
            Description
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ display: 'block', width: '100%', padding: 8, marginTop: 4 }}
            />
          </label>
          <label style={{ display: 'block', marginBottom: 12 }}>
            Priority
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              style={{ display: 'block', width: '100%', padding: 8, marginTop: 4 }}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
          <label style={{ display: 'block', marginBottom: 12 }}>
            Assignee
            <select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              style={{ display: 'block', width: '100%', padding: 8, marginTop: 4 }}
            >
              <option value="">Unassigned</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            style={{
              background: '#2563eb',
              color: '#fff',
              border: 'none',
              padding: '8px 16px',
              borderRadius: 6,
              cursor: 'pointer',
            }}
          >
            Save Changes
          </button>
        </form>
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2>Change Status</h2>
        {nextStatuses.length === 0 ? (
          <p style={{ color: '#6b7280' }}>
            This ticket is in a terminal state ({formatStatus(ticket.status)}).
          </p>
        ) : (
          <form onSubmit={handleStatusChange} style={{ display: 'flex', gap: 8 }}>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value as TicketStatus)}
              required
              style={{ padding: 8, borderRadius: 6 }}
            >
              <option value="">Select next status...</option>
              {nextStatuses.map((s) => (
                <option key={s} value={s}>
                  {formatStatus(s)}
                </option>
              ))}
            </select>
            <button
              type="submit"
              style={{
                background: '#16a34a',
                color: '#fff',
                border: 'none',
                padding: '8px 16px',
                borderRadius: 6,
                cursor: 'pointer',
              }}
            >
              Update Status
            </button>
          </form>
        )}
      </section>

      <section>
        <h2>Comments ({ticket.comments.length})</h2>
        {ticket.comments.length === 0 ? (
          <p style={{ color: '#6b7280' }}>No comments yet.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {ticket.comments.map((c) => (
              <li
                key={c.id}
                style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: 6,
                  padding: 12,
                  marginBottom: 8,
                }}
              >
                <strong>{c.createdByName}</strong>
                <span style={{ color: '#6b7280', fontSize: 13, marginLeft: 8 }}>
                  {new Date(c.createdAt).toLocaleString()}
                </span>
                <p style={{ margin: '8px 0 0' }}>{c.message}</p>
              </li>
            ))}
          </ul>
        )}
        <form onSubmit={handleAddComment} style={{ marginTop: 16 }}>
          <textarea
            rows={3}
            placeholder="Add a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            style={{ display: 'block', width: '100%', padding: 8, marginBottom: 8 }}
          />
          <button
            type="submit"
            style={{
              background: '#374151',
              color: '#fff',
              border: 'none',
              padding: '8px 16px',
              borderRadius: 6,
              cursor: 'pointer',
            }}
          >
            Add Comment
          </button>
        </form>
      </section>
    </div>
  );
}
