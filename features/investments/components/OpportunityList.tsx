import { Suspense } from 'react';
import { View, StyleSheet, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { LegendList } from '@legendapp/list';
import { useQueryClient } from '@tanstack/react-query';
import { useOpportunities } from '@/features/investments/hooks/useInvestments';
import { investmentQueries } from '@/features/investments/investments.queries';
import { OpportunityCard } from './OpportunityCard';
import { EmptyState } from '@/shared/components/EmptyState';
import { LoadingState } from '@/shared/components/LoadingState';
import { colors, spacing } from '@/shared/theme/tokens';

function OpportunityListContent() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: opportunities, isFetching } = useOpportunities();

  function handleRefresh(): void {
    queryClient.invalidateQueries({ queryKey: investmentQueries.list().queryKey });
  }

  if (!opportunities.length) {
    return (
      <EmptyState
        title="No opportunities available"
        description="Check back later for new investments"
      />
    );
  }

  return (
    <LegendList
      data={opportunities}
      renderItem={({ item }) => (
        <OpportunityCard
          opportunity={item}
          onPress={() => router.push(`/opportunity/${item.id}`)}
        />
      )}
      keyExtractor={(item) => item.id}
      estimatedItemSize={120}
      recycleItems
      contentContainerStyle={styles.list}
      refreshControl={
        <RefreshControl
          refreshing={isFetching}
          onRefresh={handleRefresh}
          tintColor={colors.primary}
        />
      }
    />
  );
}

export function OpportunityList() {
  return (
    <Suspense fallback={<View style={styles.centered}><LoadingState /></View>}>
      <OpportunityListContent />
    </Suspense>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingBottom: spacing.lg,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
});
