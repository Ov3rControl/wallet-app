import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography, borderRadius } from '@/shared/theme/tokens';

interface StatHighlightProps {
  readonly label: string;
  readonly value: string;
  readonly variant?: 'primary' | 'success' | 'warning' | 'neutral';
  readonly size?: 'small' | 'large';
}

const VARIANT_COLORS = {
  primary: { bg: colors.primaryLight, text: colors.primary },
  success: { bg: colors.successLight, text: colors.success },
  warning: { bg: colors.warningLight, text: colors.warning },
  neutral: { bg: colors.surface, text: colors.textPrimary },
} as const;

export function StatHighlight({
  label,
  value,
  variant = 'neutral',
  size = 'small',
}: StatHighlightProps) {
  const colorScheme = VARIANT_COLORS[variant];
  const valueStyle = size === 'large' ? styles.valueLarge : styles.value;

  return (
    <View style={[styles.container, { backgroundColor: colorScheme.bg }]}>
      <Text style={[valueStyle, { color: colorScheme.text }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const baseValueStyle = {
  fontWeight: typography.bold,
  marginBottom: spacing.xs,
} as const;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.md,
  },
  value: {
    ...baseValueStyle,
    fontSize: typography.lg,
  },
  valueLarge: {
    ...baseValueStyle,
    fontSize: typography.xxl,
  },
  label: {
    fontSize: typography.xs,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
