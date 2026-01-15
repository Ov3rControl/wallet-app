import { useSuspenseQuery } from '@tanstack/react-query';
import { transactionQueries } from '../wallet.queries';

export const useTransactions = () => useSuspenseQuery(transactionQueries.list());
