import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '@/shared/theme/tokens';

type MessageType = 'error' | 'info';

interface FooterProps {
  readonly children: React.ReactNode;
  readonly message?: string;
  readonly messageType?: MessageType;
}

const MESSAGE_COLORS: Record<MessageType, string> = {
  info: colors.textSecondary,
  error: colors.error,
};

export function Footer({
  children,
  message,
  messageType = 'info',
}: FooterProps) {
  return (
    <View style={styles.footer}>
      {children}
      {message && (
        <Text style={[styles.message, { color: MESSAGE_COLORS[messageType] }]}>
          {message}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    backgroundColor: colors.background,
  },
  message: {
    fontSize: typography.sm,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
