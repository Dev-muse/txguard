import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { getDb } from './db';
import { transactions } from './db/schema';
import { eq, desc } from 'drizzle-orm';

type Bindings = {
  DATABASE_URL: string;
};

const app = new Hono<{ Bindings: Bindings }>();

app.use('*', cors());

const querySchema = z.object({
  riskLevel: z.enum(['low', 'medium', 'high', 'critical']).optional(),
  status: z.enum(['approved', 'flagged', 'blocked', 'reviewing']).optional(),
});

const updateSchema = z.object({
  status: z.enum(['approved', 'flagged', 'blocked', 'reviewing']),
});

// GET /api/transactions
app.get('/api/transactions', zValidator('query', querySchema), async (c) => {
  const { riskLevel, status } = c.req.valid('query');
  const db = getDb(c.env.DATABASE_URL);

  let query = db.select().from(transactions).orderBy(desc(transactions.createdAt));

  if (riskLevel) {
    query = query.where(eq(transactions.riskLevel, riskLevel)) as typeof query;
  }
  if (status) {
    query = query.where(eq(transactions.status, status)) as typeof query;
  }

  const results = await query.limit(50);
  return c.json({ data: results });
});

// PATCH /api/transactions/:id/status
app.patch('/api/transactions/:id/status', zValidator('json', updateSchema), async (c) => {
  const id = c.req.param('id');
  const { status } = c.req.valid('json');
  const db = getDb(c.env.DATABASE_URL);

  const updated = await db
    .update(transactions)
    .set({ status })
    .where(eq(transactions.id, id))
    .returning();

  if (!updated.length) {
    return c.json({ error: 'Transaction not found' }, 404);
  }

  return c.json({ data: updated[0] });
});

export default app;