import type { Wallet, Transaction } from '@/shared/domain/wallet';
import type { Opportunity } from '@/shared/domain/investments';

interface Database {
  wallet: Wallet;
  transactions: Transaction[];
  opportunities: Opportunity[];
}

const SEED_DATA: Database = {
  wallet: {
    availableBalance: 850000,
    investedBalance: 150000,
  },
  transactions: [
    { id: 'txn_1', type: 'DEPOSIT', amount: 1000000, date: '2025-01-10T10:00:00Z' },
    { id: 'txn_2', type: 'INVEST', amount: 150000, date: '2025-01-12T14:30:00Z' },
  ],
  opportunities: [
    {
      id: 'opp_1',
      name: 'Real Estate Fund A',
      description: 'A diversified real estate investment fund focusing on commercial properties in major Saudi cities.',
      expectedReturn: 12,
      durationMonths: 24,
      minimumInvestment: 100000,
    },
    {
      id: 'opp_2',
      name: 'Tech Growth Fund',
      description: 'Investment in high-growth technology startups across the MENA region.',
      expectedReturn: 18,
      durationMonths: 36,
      minimumInvestment: 250000,
    },
    {
      id: 'opp_3',
      name: 'Green Energy Fund',
      description: 'Sustainable investment in renewable energy projects supporting Vision 2030.',
      expectedReturn: 10,
      durationMonths: 18,
      minimumInvestment: 50000,
    },
    {
      id: 'opp_4',
      name: 'Sukuk Income Fund',
      description: 'Shariah-compliant fixed income fund investing in government and corporate sukuk.',
      expectedReturn: 6,
      durationMonths: 12,
      minimumInvestment: 100000,
    },
  ],
};

let db: Database = structuredClone(SEED_DATA);

export const generateId = (prefix: string): string =>
  `${prefix}_${Math.random().toString(36).substring(2, 11)}`;

export const getWallet = (): Wallet => structuredClone(db.wallet);

export const updateWallet = (updates: Partial<Wallet>): Wallet => {
  db.wallet = { ...db.wallet, ...updates };
  return structuredClone(db.wallet);
};

export const getTransactions = (): Transaction[] => structuredClone(db.transactions);

export const addTransaction = (transaction: Transaction): void => {
  db.transactions = [transaction, ...db.transactions];
};

export const getOpportunities = (): Opportunity[] => structuredClone(db.opportunities);

export const getOpportunityById = (id: string): Opportunity | undefined =>
  db.opportunities.find((o) => o.id === id);

export const resetDb = (): void => {
  db = structuredClone(SEED_DATA);
};
