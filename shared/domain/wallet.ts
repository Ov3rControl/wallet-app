import { z } from 'zod';
import { CentsSchema, PositiveCentsSchema } from './money';

export const WalletSchema = z.object({
  availableBalance: CentsSchema,
  investedBalance: CentsSchema,
});

export type Wallet = z.infer<typeof WalletSchema>;

export const WalletResponseSchema = WalletSchema;

export const TransactionTypeSchema = z.enum(['DEPOSIT', 'INVEST']);

export type TransactionType = z.infer<typeof TransactionTypeSchema>;

export const TransactionSchema = z.object({
  id: z.string().min(1, { error: 'Transaction ID is required' }),
  type: TransactionTypeSchema,
  amount: PositiveCentsSchema,
  date: z.iso.datetime({ error: 'Invalid date format' }),
});

export type Transaction = z.infer<typeof TransactionSchema>;

export const TransactionsResponseSchema = z.array(TransactionSchema);
