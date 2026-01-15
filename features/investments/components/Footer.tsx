import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '@/shared/theme/tokens';

interface FooterProps {
  readonly children: React.ReactNode;
  readonly message?: string;
  readonly messageType?: 'error' | 'info';
}

export const Footer = ({ children, message, messageType = 'info' }: FooterProps) => (
  <View style={styles.footer}>
    {children}
    {message && (
      <Text style={[styles.message, messageType === 'error' && styles.error]}>
        {message}
      </Text>
    )}
  </View>
);

const styles = StyleSheet.create({
  footer: {
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    backgroundColor: colors.background,
  },
  message: {
    fontSize: typography.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  error: {
    color: colors.error,
  },
});
