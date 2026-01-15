import { handleRequest } from '@/shared/server';
import type { Wallet, Transaction } from '@/shared/domain/wallet';
import type { Opportunity } from '@/shared/domain/investments';

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

const get = async <T>(path: string): Promise<T> => {
  const response = await handleRequest<T>({ method: 'GET', path });
  if (!response.ok) {
    throw new ApiError(response.error ?? 'Request failed', response.status);
  }
  return response.data as T;
};

const post = async <T>(path: string, body: unknown): Promise<T> => {
  const response = await handleRequest<T>({ method: 'POST', path, body });
  if (!response.ok) {
    throw new ApiError(response.error ?? 'Request failed', response.status);
  }
  return response.data as T;
};

export const api = {
  getWallet: () => get<Wallet>('/wallet'),
  getTransactions: () => get<Transaction[]>('/transactions'),
  getOpportunities: () => get<Opportunity[]>('/opportunities'),
  getOpportunityById: (id: string) => get<Opportunity>(`/opportunities/${id}`),
  invest: (opportunityId: string, amount: number) =>
    post<{ success: boolean }>('/invest', { opportunityId, amount }),
};
