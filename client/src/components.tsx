import { TicketStatus } from './api';

const STATUS_COLORS: Record<TicketStatus, string> = {
  open: '#2563eb',
  in_progress: '#ca8a04',
  resolved: '#16a34a',
  closed: '#6b7280',
  cancelled: '#dc2626',
};

export function StatusBadge({ status }: { status: TicketStatus }) {
  return (
    <span
      style={{
        background: STATUS_COLORS[status],
        color: '#fff',
        padding: '2px 8px',
        borderRadius: 4,
        fontSize: 12,
        textTransform: 'capitalize',
      }}
    >
      {status.replace('_', ' ')}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: string }) {
  const colors: Record<string, string> = {
    low: '#6b7280',
    medium: '#ca8a04',
    high: '#dc2626',
  };
  return (
    <span
      style={{
        background: colors[priority] || '#6b7280',
        color: '#fff',
        padding: '2px 8px',
        borderRadius: 4,
        fontSize: 12,
        textTransform: 'capitalize',
      }}
    >
      {priority}
    </span>
  );
}

export function ErrorBanner({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div
      style={{
        background: '#fef2f2',
        border: '1px solid #fecaca',
        color: '#b91c1c',
        padding: '12px 16px',
        borderRadius: 6,
        marginBottom: 16,
      }}
    >
      {message}
    </div>
  );
}

export function Loading() {
  return <p style={{ color: '#6b7280' }}>Loading...</p>;
}
