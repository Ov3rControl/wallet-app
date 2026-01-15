import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/shared/theme/tokens';

interface ScreenContainerProps {
  readonly children: React.ReactNode;
  readonly edges?: readonly ('top' | 'bottom' | 'left' | 'right')[];
}

export function ScreenContainer({
  children,
  edges = ['bottom'],
}: ScreenContainerProps) {
  return (
    <SafeAreaView style={styles.container} edges={edges}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
