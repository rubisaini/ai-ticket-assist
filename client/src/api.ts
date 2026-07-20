export type TicketStatus =
  | 'open'
  | 'in_progress'
  | 'resolved'
  | 'closed'
  | 'cancelled';

export type TicketPriority = 'low' | 'medium' | 'high';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface Ticket {
  id: number;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignedTo: number | null;
  assignedToName: string | null;
  createdBy: number;
  createdByName: string;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: number;
  ticketId: number;
  message: string;
  createdBy: number;
  createdByName: string;
  createdAt: string;
}

export interface TicketDetail extends Ticket {
  comments: Comment[];
}

const VALID_TRANSITIONS: Record<TicketStatus, TicketStatus[]> = {
  open: ['in_progress', 'cancelled'],
  in_progress: ['resolved', 'cancelled'],
  resolved: ['closed'],
  closed: [],
  cancelled: [],
};

export function getValidNextStatuses(status: TicketStatus): TicketStatus[] {
  return VALID_TRANSITIONS[status];
}

export function formatStatus(status: TicketStatus): string {
  return status.replace('_', ' ');
}

export async function api<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export const ticketsApi = {
  list: (q?: string, status?: string) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (status) params.set('status', status);
    const qs = params.toString();
    return api<Ticket[]>(`/api/tickets${qs ? `?${qs}` : ''}`);
  },
  get: (id: number) => api<TicketDetail>(`/api/tickets/${id}`),
  create: (body: object) =>
    api<Ticket>('/api/tickets', { method: 'POST', body: JSON.stringify(body) }),
  update: (id: number, body: object) =>
    api<Ticket>(`/api/tickets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    }),
  updateStatus: (id: number, status: TicketStatus) =>
    api<Ticket>(`/api/tickets/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  addComment: (id: number, body: object) =>
    api<Comment>(`/api/tickets/${id}/comments`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
};

export const usersApi = {
  list: () => api<User[]>('/api/users'),
};
