import { pgTable, uuid, integer, timestamp, pgEnum, index } from 'drizzle-orm/pg-core';

// Restricted ENUM options enforced by PostgreSQL
export const riskLevelEnum = pgEnum('risk_level', ['low', 'medium', 'high', 'critical']);
export const txStatusEnum  = pgEnum('tx_status',  ['approved', 'flagged', 'blocked', 'reviewing']);

export const transactions = pgTable(
  'transactions',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    
    // Amount stored as an integer (minor units/cents) to prevent floating-point rounding errors
    amount: integer('amount').notNull(),
    
    riskScore: integer('risk_score').notNull(),
    riskLevel: riskLevelEnum('risk_level').notNull(),
    status: txStatusEnum('status').notNull().default('reviewing'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    byCreatedAt: index('idx_transactions_created_at').on(table.createdAt),
    byRiskLevel: index('idx_transactions_risk_level').on(table.riskLevel),
    byStatus: index('idx_transactions_status').on(table.status),
  })
);

export type Transaction = typeof transactions.$inferSelect;
export type NewTransaction = typeof transactions.$inferInsert;