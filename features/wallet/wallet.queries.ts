import { queryOptions } from '@tanstack/react-query';
import { api } from '@/shared/lib/api';
import type { Transaction } from '@/shared/domain/wallet';

export const transactionQueries = {
  all: () => ['transactions'] as const,

  list: () =>
    queryOptions({
      queryKey: transactionQueries.all(),
      queryFn: api.getTransactions,
      select: (data: Transaction[]) =>
        [...data].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        ),
    }),
};
