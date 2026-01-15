import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
} from 'react-native';
import { match } from 'ts-pattern';
import { colors, spacing, typography, borderRadius } from '@/shared/theme/tokens';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface ButtonProps {
  readonly title: string;
  readonly onPress: () => void;
  readonly variant?: ButtonVariant;
  readonly disabled?: boolean;
  readonly loading?: boolean;
  readonly style?: ViewStyle;
}

function getVariantConfig(variant: ButtonVariant) {
  return match(variant)
    .with('primary', () => ({
      buttonStyle: styles.primary,
      textColor: colors.background,
      spinnerColor: colors.background,
    }))
    .with('secondary', () => ({
      buttonStyle: styles.secondary,
      textColor: colors.primary,
      spinnerColor: colors.primary,
    }))
    .with('danger', () => ({
      buttonStyle: styles.danger,
      textColor: colors.background,
      spinnerColor: colors.background,
    }))
    .exhaustive();
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const config = getVariantConfig(variant);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        config.buttonStyle,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
    >
      {loading ? (
        <ActivityIndicator size="small" color={config.spinnerColor} />
      ) : (
        <Text style={[styles.text, { color: config.textColor }]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  danger: {
    backgroundColor: colors.error,
  },
  pressed: {
    opacity: 0.9,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontSize: typography.md,
    fontWeight: typography.semibold,
  },
});
