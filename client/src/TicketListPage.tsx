import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Ticket, ticketsApi } from './api';
import { ErrorBanner, Loading, PriorityBadge, StatusBadge } from './components';

const STATUSES = ['', 'open', 'in_progress', 'resolved', 'closed', 'cancelled'];

export function TicketListPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    ticketsApi
      .list(search || undefined, statusFilter || undefined)
      .then(setTickets)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [search, statusFilter]);

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
        }}
      >
        <h1 style={{ margin: 0 }}>Support Tickets</h1>
        <Link
          to="/tickets/new"
          style={{
            background: '#2563eb',
            color: '#fff',
            padding: '8px 16px',
            borderRadius: 6,
            textDecoration: 'none',
          }}
        >
          + New Ticket
        </Link>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <input
          type="search"
          placeholder="Search title or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s ? s.replace('_', ' ') : 'All statuses'}
            </option>
          ))}
        </select>
      </div>

      <ErrorBanner message={error} />

      {loading ? (
        <Loading />
      ) : tickets.length === 0 ? (
        <p style={{ color: '#6b7280' }}>No tickets found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #e5e7eb', textAlign: 'left' }}>
              <th style={{ padding: 8 }}>Title</th>
              <th style={{ padding: 8 }}>Priority</th>
              <th style={{ padding: 8 }}>Status</th>
              <th style={{ padding: 8 }}>Assignee</th>
              <th style={{ padding: 8 }}>Updated</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td style={{ padding: 8 }}>
                  <Link to={`/tickets/${t.id}`}>{t.title}</Link>
                </td>
                <td style={{ padding: 8 }}>
                  <PriorityBadge priority={t.priority} />
                </td>
                <td style={{ padding: 8 }}>
                  <StatusBadge status={t.status} />
                </td>
                <td style={{ padding: 8 }}>{t.assignedToName || '—'}</td>
                <td style={{ padding: 8, color: '#6b7280', fontSize: 14 }}>
                  {new Date(t.updatedAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
