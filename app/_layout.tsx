import { Stack } from 'expo-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/shared/lib/queryClient';
import { ErrorBoundary } from '@/shared/components/ErrorBoundary';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="opportunity/[id]"
            options={{
              headerShown: true,
              title: 'Opportunity',
              headerBackTitle: 'Back',
              presentation: 'card',
            }}
          />
        </Stack>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
