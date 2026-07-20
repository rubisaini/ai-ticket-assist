import { Router, Request, Response, NextFunction } from 'express';
import {
  addComment,
  createTicket,
  getTicketById,
  listTickets,
  listUsers,
  updateTicket,
  updateTicketStatus,
} from './repository';
import { canTransition, formatTransitionError } from './stateMachine';
import {
  validateCreateComment,
  validateCreateTicket,
  validateStatusUpdate,
  validateUpdateTicket,
  ValidationError,
} from './validation';

export const apiRouter = Router();

apiRouter.get('/users', (_req: Request, res: Response) => {
  res.json(listUsers());
});

apiRouter.get('/tickets', (req: Request, res: Response) => {
  const q = typeof req.query.q === 'string' ? req.query.q : undefined;
  const status =
    typeof req.query.status === 'string' ? req.query.status : undefined;
  res.json(listTickets(q, status));
});

apiRouter.get('/tickets/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const ticket = getTicketById(id);
  if (!ticket) {
    res.status(404).json({ error: 'Ticket not found' });
    return;
  }
  res.json(ticket);
});

apiRouter.post('/tickets', (req: Request, res: Response, next: NextFunction) => {
  try {
    const input = validateCreateTicket(req.body);
    const ticket = createTicket(input);
    res.status(201).json(ticket);
  } catch (err) {
    next(err);
  }
});

apiRouter.put(
  '/tickets/:id',
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id);
      const input = validateUpdateTicket(req.body);
      const ticket = updateTicket(id, input);
      if (!ticket) {
        res.status(404).json({ error: 'Ticket not found' });
        return;
      }
      res.json(ticket);
    } catch (err) {
      next(err);
    }
  }
);

apiRouter.patch(
  '/tickets/:id/status',
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id);
      const { status } = validateStatusUpdate(req.body);
      const existing = getTicketById(id);
      if (!existing) {
        res.status(404).json({ error: 'Ticket not found' });
        return;
      }
      if (!canTransition(existing.status, status)) {
        res.status(400).json({
          error: formatTransitionError(existing.status, status),
        });
        return;
      }
      const ticket = updateTicketStatus(id, status);
      res.json(ticket);
    } catch (err) {
      next(err);
    }
  }
);

apiRouter.post(
  '/tickets/:id/comments',
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id);
      const input = validateCreateComment(req.body);
      const comment = addComment(id, input);
      if (!comment) {
        res.status(404).json({ error: 'Ticket not found' });
        return;
      }
      res.status(201).json(comment);
    } catch (err) {
      next(err);
    }
  }
);
