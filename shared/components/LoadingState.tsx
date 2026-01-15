import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { colors, spacing } from '@/shared/theme/tokens';

interface LoadingStateProps {
  readonly size?: 'small' | 'large';
}

export function LoadingState({ size = 'large' }: LoadingStateProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
});
