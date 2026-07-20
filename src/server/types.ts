export type TicketStatus =
  | 'open'
  | 'in_progress'
  | 'resolved'
  | 'closed'
  | 'cancelled';

export type TicketPriority = 'low' | 'medium' | 'high';

export type UserRole = 'agent' | 'admin';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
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

export interface CreateTicketInput {
  title: string;
  description: string;
  priority: TicketPriority;
  assignedTo?: number | null;
  createdBy?: number;
}

export interface UpdateTicketInput {
  title?: string;
  description?: string;
  priority?: TicketPriority;
  assignedTo?: number | null;
}

export interface CreateCommentInput {
  message: string;
  createdBy?: number;
}

export interface StatusUpdateInput {
  status: TicketStatus;
}
