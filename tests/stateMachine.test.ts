import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import fs from 'fs';
import path from 'path';
import { createApp } from '../src/server/app';
import { initTestDb, resetDb } from '../src/server/db';

const TEST_DB = path.join(process.cwd(), 'database', 'test-tickets.db');

describe('Ticket status state machine', () => {
  const app = createApp();

  beforeAll(() => {
    initTestDb(TEST_DB);
    process.env.DATABASE_PATH = TEST_DB;
  });

  afterAll(() => {
    resetDb();
    if (fs.existsSync(TEST_DB)) {
      fs.unlinkSync(TEST_DB);
    }
  });

  async function createTicket() {
    const res = await request(app)
      .post('/api/tickets')
      .send({
        title: 'Test ticket',
        description: 'For state machine tests',
        priority: 'medium',
        createdBy: 1,
      });
    return res.body.id as number;
  }

  async function setStatus(ticketId: number, status: string) {
    return request(app)
      .patch(`/api/tickets/${ticketId}/status`)
      .send({ status });
  }

  describe('valid transitions', () => {
    it('open → in_progress', async () => {
      const id = await createTicket();
      const res = await setStatus(id, 'in_progress');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('in_progress');
    });

    it('in_progress → resolved', async () => {
      const id = await createTicket();
      await setStatus(id, 'in_progress');
      const res = await setStatus(id, 'resolved');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('resolved');
    });

    it('resolved → closed', async () => {
      const id = await createTicket();
      await setStatus(id, 'in_progress');
      await setStatus(id, 'resolved');
      const res = await setStatus(id, 'closed');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('closed');
    });

    it('open → cancelled', async () => {
      const id = await createTicket();
      const res = await setStatus(id, 'cancelled');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('cancelled');
    });

    it('in_progress → cancelled', async () => {
      const id = await createTicket();
      await setStatus(id, 'in_progress');
      const res = await setStatus(id, 'cancelled');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('cancelled');
    });
  });

  describe('invalid transitions', () => {
    it('open → resolved returns 400', async () => {
      const id = await createTicket();
      const res = await setStatus(id, 'resolved');
      expect(res.status).toBe(400);
      expect(res.body.error).toContain('Invalid status transition');
    });

    it('open → closed returns 400', async () => {
      const id = await createTicket();
      const res = await setStatus(id, 'closed');
      expect(res.status).toBe(400);
    });

    it('in_progress → open returns 400', async () => {
      const id = await createTicket();
      await setStatus(id, 'in_progress');
      const res = await setStatus(id, 'open');
      expect(res.status).toBe(400);
    });

    it('resolved → in_progress returns 400', async () => {
      const id = await createTicket();
      await setStatus(id, 'in_progress');
      await setStatus(id, 'resolved');
      const res = await setStatus(id, 'in_progress');
      expect(res.status).toBe(400);
    });

    it('closed → open returns 400', async () => {
      const id = await createTicket();
      await setStatus(id, 'in_progress');
      await setStatus(id, 'resolved');
      await setStatus(id, 'closed');
      const res = await setStatus(id, 'open');
      expect(res.status).toBe(400);
    });

    it('cancelled → in_progress returns 400', async () => {
      const id = await createTicket();
      await setStatus(id, 'cancelled');
      const res = await setStatus(id, 'in_progress');
      expect(res.status).toBe(400);
    });
  });

  describe('edge cases', () => {
    it('transition on non-existent ticket returns 404', async () => {
      const res = await setStatus(99999, 'in_progress');
      expect(res.status).toBe(404);
    });

    it('invalid status value returns 422', async () => {
      const id = await createTicket();
      const res = await request(app)
        .patch(`/api/tickets/${id}/status`)
        .send({ status: 'invalid' });
      expect(res.status).toBe(422);
    });
  });
});
