import { TicketPriority, TicketStatus } from './types';

const PRIORITIES: TicketPriority[] = ['low', 'medium', 'high'];
const STATUSES: TicketStatus[] = [
  'open',
  'in_progress',
  'resolved',
  'closed',
  'cancelled',
];

export class ValidationError extends Error {
  statusCode = 422;
}

export function validateCreateTicket(body: Record<string, unknown>) {
  const errors: string[] = [];

  if (!body.title || typeof body.title !== 'string' || !body.title.trim()) {
    errors.push('title is required');
  }
  if (
    !body.description ||
    typeof body.description !== 'string' ||
    !body.description.trim()
  ) {
    errors.push('description is required');
  }
  if (!body.priority || !PRIORITIES.includes(body.priority as TicketPriority)) {
    errors.push('priority must be low, medium, or high');
  }
  if (
    body.assignedTo !== undefined &&
    body.assignedTo !== null &&
    typeof body.assignedTo !== 'number'
  ) {
    errors.push('assignedTo must be a number or null');
  }

  if (errors.length > 0) {
    throw new ValidationError(errors.join('; '));
  }

  return {
    title: (body.title as string).trim(),
    description: (body.description as string).trim(),
    priority: body.priority as TicketPriority,
    assignedTo: (body.assignedTo as number | null | undefined) ?? null,
    createdBy: typeof body.createdBy === 'number' ? body.createdBy : 1,
  };
}

export function validateUpdateTicket(body: Record<string, unknown>) {
  const errors: string[] = [];

  if (body.title !== undefined) {
    if (typeof body.title !== 'string' || !body.title.trim()) {
      errors.push('title cannot be empty');
    }
  }
  if (body.description !== undefined) {
    if (typeof body.description !== 'string' || !body.description.trim()) {
      errors.push('description cannot be empty');
    }
  }
  if (
    body.priority !== undefined &&
    !PRIORITIES.includes(body.priority as TicketPriority)
  ) {
    errors.push('priority must be low, medium, or high');
  }
  if (
    body.assignedTo !== undefined &&
    body.assignedTo !== null &&
    typeof body.assignedTo !== 'number'
  ) {
    errors.push('assignedTo must be a number or null');
  }

  if (errors.length > 0) {
    throw new ValidationError(errors.join('; '));
  }

  const result: Record<string, unknown> = {};
  if (body.title !== undefined) result.title = (body.title as string).trim();
  if (body.description !== undefined)
    result.description = (body.description as string).trim();
  if (body.priority !== undefined) result.priority = body.priority;
  if (body.assignedTo !== undefined) result.assignedTo = body.assignedTo;

  return result;
}

export function validateStatusUpdate(body: Record<string, unknown>) {
  if (!body.status || !STATUSES.includes(body.status as TicketStatus)) {
    throw new ValidationError(
      'status must be open, in_progress, resolved, closed, or cancelled'
    );
  }
  return { status: body.status as TicketStatus };
}

export function validateCreateComment(body: Record<string, unknown>) {
  if (
    !body.message ||
    typeof body.message !== 'string' ||
    !body.message.trim()
  ) {
    throw new ValidationError('message is required');
  }
  return {
    message: (body.message as string).trim(),
    createdBy: typeof body.createdBy === 'number' ? body.createdBy : 1,
  };
}
