import { useSuspenseQuery } from '@tanstack/react-query';
import { investmentQueries } from '../investments.queries';

export const useOpportunities = () => useSuspenseQuery(investmentQueries.list());

export const useOpportunity = (id: string) => useSuspenseQuery(investmentQueries.detail(id));
