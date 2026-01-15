import { View, StyleSheet } from 'react-native';
import { ScreenContainer, SectionHeader, BalanceSummary } from '@/shared/components';
import { TransactionList } from '@/features/wallet';
import { spacing } from '@/shared/theme/tokens';

export default function WalletScreen() {
  return (
    <ScreenContainer>
      <BalanceSummary />
      <SectionHeader title="Transactions" />
      <View style={styles.listContainer}>
        <TransactionList />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
});
