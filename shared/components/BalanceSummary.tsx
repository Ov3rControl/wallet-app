import { Suspense } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useWallet, computeTotalBalance } from '@/shared/state/wallet';
import { formatCurrency } from '@/shared/domain/money';
import { colors, spacing, typography, borderRadius, shadows } from '@/shared/theme/tokens';
import { LoadingState } from './LoadingState';

function BalanceContent() {
  const { data: wallet } = useWallet();
  const totalBalance = computeTotalBalance(wallet);

  return (
    <View style={styles.container}>
      <View style={styles.heroSection}>
        <Text style={styles.heroLabel}>Total Balance</Text>
        <Text style={styles.heroAmount}>{formatCurrency(totalBalance)}</Text>
      </View>
      <View style={styles.splitSection}>
        <View style={styles.splitItem}>
          <View style={[styles.indicator, styles.availableIndicator]} />
          <View style={styles.splitContent}>
            <Text style={styles.splitLabel}>Available</Text>
            <Text style={styles.splitAmount}>{formatCurrency(wallet.availableBalance)}</Text>
          </View>
        </View>
        <View style={styles.divider} />
        <View style={styles.splitItem}>
          <View style={[styles.indicator, styles.investedIndicator]} />
          <View style={styles.splitContent}>
            <Text style={styles.splitLabel}>Invested</Text>
            <Text style={styles.splitAmount}>{formatCurrency(wallet.investedBalance)}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

function BalanceFallback() {
  return (
    <View style={styles.container}>
      <View style={styles.loadingPlaceholder}>
        <LoadingState size="small" />
      </View>
    </View>
  );
}

export function BalanceSummary() {
  return (
    <Suspense fallback={<BalanceFallback />}>
      <BalanceContent />
    </Suspense>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    ...shadows.lg,
  },
  loadingPlaceholder: {
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroSection: {
    alignItems: 'center',
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  heroLabel: {
    fontSize: typography.sm,
    color: colors.whiteTranslucent,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.xs,
  },
  heroAmount: {
    fontSize: typography.xxxl,
    fontWeight: typography.bold,
    color: colors.white,
  },
  splitSection: {
    flexDirection: 'row',
    backgroundColor: colors.whiteOverlay,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  splitItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  indicator: {
    width: 4,
    height: 32,
    borderRadius: 2,
    marginRight: spacing.sm,
  },
  availableIndicator: { backgroundColor: colors.successBright },
  investedIndicator: { backgroundColor: colors.warningBright },
  splitContent: { flex: 1 },
  splitLabel: {
    fontSize: typography.xs,
    color: colors.whiteTranslucent,
    marginBottom: 2,
  },
  splitAmount: {
    fontSize: typography.md,
    fontWeight: typography.semibold,
    color: colors.white,
  },
  divider: {
    width: 1,
    backgroundColor: colors.whiteDimmed,
    marginHorizontal: spacing.md,
  },
});
