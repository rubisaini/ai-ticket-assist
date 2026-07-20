import { TicketStatus } from './types';

const VALID_TRANSITIONS: Record<TicketStatus, TicketStatus[]> = {
  open: ['in_progress', 'cancelled'],
  in_progress: ['resolved', 'cancelled'],
  resolved: ['closed'],
  closed: [],
  cancelled: [],
};

export function canTransition(from: TicketStatus, to: TicketStatus): boolean {
  return VALID_TRANSITIONS[from].includes(to);
}

export function getValidNextStatuses(from: TicketStatus): TicketStatus[] {
  return [...VALID_TRANSITIONS[from]];
}

export function formatTransitionError(from: TicketStatus, to: TicketStatus): string {
  return `Invalid status transition from ${from} to ${to}`;
}

export { VALID_TRANSITIONS };
