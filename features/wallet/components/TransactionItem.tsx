import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Transaction } from '@/shared/domain/wallet';
import { formatCurrency, formatRelativeTime } from '@/shared/domain/money';
import { colors, spacing, typography, borderRadius } from '@/shared/theme/tokens';

interface TransactionItemProps {
  readonly transaction: Transaction;
}

export const TransactionItem = ({ transaction }: TransactionItemProps) => {
  const isDeposit = transaction.type === 'DEPOSIT';

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, isDeposit ? styles.depositIcon : styles.investIcon]}>
        <Ionicons
          name={isDeposit ? 'arrow-down' : 'trending-up'}
          size={18}
          color={isDeposit ? colors.success : colors.primary}
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.type}>{isDeposit ? 'Deposit' : 'Investment'}</Text>
        <Text style={styles.date}>{formatRelativeTime(transaction.date)}</Text>
      </View>

      <Text style={[styles.amount, isDeposit ? styles.depositAmount : styles.investAmount]}>
        {isDeposit ? '+' : '-'}{formatCurrency(transaction.amount)}
      </Text>
    </View>
  );
};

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
  depositIcon: {
    backgroundColor: '#ECFDF5',
  },
  investIcon: {
    backgroundColor: '#EEF2FF',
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
  depositAmount: {
    color: colors.success,
  },
  investAmount: {
    color: colors.textPrimary,
  },
});
