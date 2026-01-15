import { z } from 'zod';
import { PositiveCentsSchema } from './money';

export const OpportunitySchema = z.object({
  id: z.string().min(1, { error: 'Opportunity ID is required' }),
  name: z.string().min(1, { error: 'Name is required' }),
  description: z.string(),
  expectedReturn: z
    .number({ error: 'Expected return must be a number' })
    .positive({ error: 'Expected return must be positive' }),
  durationMonths: z
    .int({ error: 'Duration must be a whole number' })
    .positive({ error: 'Duration must be at least 1 month' }),
  minimumInvestment: PositiveCentsSchema,
});

export type Opportunity = z.infer<typeof OpportunitySchema>;

export const OpportunitiesResponseSchema = z.array(OpportunitySchema);
export const OpportunityResponseSchema = OpportunitySchema;

export const InvestRequestSchema = z.object({
  opportunityId: z.string().min(1, { error: 'Opportunity ID is required' }),
  amount: PositiveCentsSchema,
});

export type InvestRequest = z.infer<typeof InvestRequestSchema>;
