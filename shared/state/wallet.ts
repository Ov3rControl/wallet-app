import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { api } from '@/shared/lib/api';
import type { Cents } from '@/shared/domain/money';
import type { Wallet } from '@/shared/domain/wallet';

export type { Wallet };

export const walletQueries = {
  all: () => ['wallet'] as const,
  balance: () =>
    queryOptions({
      queryKey: [...walletQueries.all(), 'balance'] as const,
      queryFn: api.getWallet,
    }),
};

export const useWallet = () => useSuspenseQuery(walletQueries.balance());

export const useTotalBalance = () => {
  const { data: wallet, ...rest } = useWallet();
  return { ...rest, data: computeTotalBalance(wallet) };
};

export const useCanAfford = (amount: number) => {
  const { data: wallet } = useWallet();
  return wallet.availableBalance >= amount;
};

export const computeTotalBalance = (wallet: Wallet): Cents =>
  wallet.availableBalance + wallet.investedBalance;
