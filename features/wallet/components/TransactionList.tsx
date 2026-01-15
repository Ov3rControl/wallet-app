import { Suspense } from 'react';
import { View, StyleSheet, RefreshControl } from 'react-native';
import { LegendList } from '@legendapp/list';
import { useQueryClient } from '@tanstack/react-query';
import { useTransactions } from '@/features/wallet/hooks/useTransactions';
import { transactionQueries } from '@/features/wallet/wallet.queries';
import { TransactionItem } from './TransactionItem';
import { Card } from '@/shared/components/Card';
import { EmptyState } from '@/shared/components/EmptyState';
import { LoadingState } from '@/shared/components/LoadingState';
import { colors, spacing } from '@/shared/theme/tokens';

function TransactionListContent() {
  const queryClient = useQueryClient();
  const { data: transactions, isFetching } = useTransactions();

  function handleRefresh(): void {
    queryClient.invalidateQueries({ queryKey: transactionQueries.list().queryKey });
  }

  if (!transactions.length) {
    return (
      <EmptyState
        title="No transactions yet"
        description="Your transactions will appear here"
      />
    );
  }

  return (
    <Card style={styles.card}>
      <LegendList
        data={transactions}
        renderItem={({ item }) => <TransactionItem transaction={item} />}
        keyExtractor={(item) => item.id}
        estimatedItemSize={72}
        recycleItems
        maintainVisibleContentPosition
        refreshControl={
          <RefreshControl
            refreshing={isFetching}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }
      />
    </Card>
  );
}

export function TransactionList() {
  return (
    <Suspense fallback={<View style={styles.centered}><LoadingState /></View>}>
      <TransactionListContent />
    </Suspense>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 0,
    overflow: 'hidden',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
});
