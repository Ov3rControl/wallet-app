import { queryOptions } from '@tanstack/react-query';
import { api } from '@/shared/lib/api';

export const investmentQueries = {
  all: () => ['investments'] as const,

  list: () =>
    queryOptions({
      queryKey: [...investmentQueries.all(), 'list'] as const,
      queryFn: api.getOpportunities,
    }),

  detail: (id: string) =>
    queryOptions({
      queryKey: [...investmentQueries.all(), 'detail', id] as const,
      queryFn: () => api.getOpportunityById(id),
    }),
};
