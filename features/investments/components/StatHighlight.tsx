import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography, borderRadius } from '@/shared/theme/tokens';

interface StatHighlightProps {
  readonly label: string;
  readonly value: string;
  readonly variant?: 'primary' | 'success' | 'warning' | 'neutral';
  readonly size?: 'small' | 'large';
}

const variantColors = {
  primary: { bg: '#EEF2FF', text: colors.primary },
  success: { bg: '#ECFDF5', text: colors.success },
  warning: { bg: '#FFFBEB', text: colors.warning },
  neutral: { bg: colors.surface, text: colors.textPrimary },
};

export const StatHighlight = ({
  label,
  value,
  variant = 'neutral',
  size = 'small',
}: StatHighlightProps) => {
  const colorScheme = variantColors[variant];

  return (
    <View style={[styles.container, { backgroundColor: colorScheme.bg }]}>
      <Text style={[styles.value, size === 'large' && styles.valueLarge, { color: colorScheme.text }]}>
        {value}
      </Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.md,
  },
  value: {
    fontSize: typography.lg,
    fontWeight: typography.bold,
    marginBottom: spacing.xs,
  },
  valueLarge: {
    fontSize: typography.xxl,
  },
  label: {
    fontSize: typography.xs,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
