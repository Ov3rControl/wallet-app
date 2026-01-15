import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/shared/lib/api';
import { walletQueries, Wallet } from '@/shared/state/wallet';

interface InvestParams {
  readonly opportunityId: string;
  readonly amount: number;
}

export const useInvest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ opportunityId, amount }: InvestParams) =>
      api.invest(opportunityId, amount),

    onMutate: async ({ amount }) => {
      const balanceKey = walletQueries.balance().queryKey;
      await queryClient.cancelQueries({ queryKey: balanceKey });

      const previousWallet = queryClient.getQueryData<Wallet>(balanceKey);

      if (previousWallet) {
        queryClient.setQueryData<Wallet>(balanceKey, {
          availableBalance: previousWallet.availableBalance - amount,
          investedBalance: previousWallet.investedBalance + amount,
        });
      }

      return { previousWallet };
    },

    onError: (_err, _variables, context) => {
      if (context?.previousWallet) {
        queryClient.setQueryData<Wallet>(
          walletQueries.balance().queryKey,
          context.previousWallet
        );
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: walletQueries.all() });
    },
  });
};
