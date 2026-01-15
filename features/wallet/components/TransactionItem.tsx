import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { match } from 'ts-pattern';
import type { Transaction, TransactionType } from '@/shared/domain/wallet';
import { formatCurrency, formatRelativeTime } from '@/shared/domain/money';
import { colors, spacing, typography, borderRadius } from '@/shared/theme/tokens';

const TRANSACTION_CONFIG = {
  DEPOSIT: {
    icon: 'arrow-down',
    iconColor: colors.success,
    iconBg: colors.successLight,
    label: 'Deposit',
    prefix: '+',
    amountColor: colors.success,
  },
  INVEST: {
    icon: 'trending-up',
    iconColor: colors.primary,
    iconBg: colors.primaryLight,
    label: 'Investment',
    prefix: '-',
    amountColor: colors.textPrimary,
  },
} as const;

function getTransactionConfig(type: TransactionType) {
  return match(type)
    .with('DEPOSIT', () => TRANSACTION_CONFIG.DEPOSIT)
    .with('INVEST', () => TRANSACTION_CONFIG.INVEST)
    .exhaustive();
}

interface TransactionItemProps {
  readonly transaction: Transaction;
}

export function TransactionItem({ transaction }: TransactionItemProps) {
  const config = getTransactionConfig(transaction.type);

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: config.iconBg }]}>
        <Ionicons name={config.icon} size={18} color={config.iconColor} />
      </View>

      <View style={styles.content}>
        <Text style={styles.type}>{config.label}</Text>
        <Text style={styles.date}>{formatRelativeTime(transaction.date)}</Text>
      </View>

      <Text style={[styles.amount, { color: config.amountColor }]}>
        {config.prefix}{formatCurrency(transaction.amount)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
  },
  type: {
    fontSize: typography.md,
    fontWeight: typography.medium,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  date: {
    fontSize: typography.sm,
    color: colors.textMuted,
  },
  amount: {
    fontSize: typography.md,
    fontWeight: typography.semibold,
  },
});
