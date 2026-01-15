# Wallet App

React Native Expo app for wallet management and investments.

## Tech Stack

- Expo SDK 54 + Expo Router v6
- React 19.1 + TanStack Query v5
- Zod v4 + ts-pattern
- TypeScript strict mode

## Quick Start

```bash
pnpm install && pnpm start
```

## State Management

**TanStack Query** handles all server state - no Redux/Zustand needed.

```
shared/state/wallet.ts    → wallet queries (useWallet, useCanAfford)
features/*/hooks/         → feature-specific hooks
shared/lib/queryClient.ts → singleton client at root
```

Key patterns:

- `useSuspenseQuery` + `<Suspense>` for loading states
- Optimistic updates in `useInvest` - instant UI, rollback on error
- Query cache is single source of truth across screens

## Money Handling

All values stored as **cents (integers)** to avoid floating-point errors:

```typescript
type Cents = number;  // 1000 = $10.00

amountToCents(10.50) → 1050
centsToAmount(1050)  → 10.50
formatCurrency(1050) → "10.50 SAR"
```

Zod schemas enforce constraints:

- `CentsSchema` - non-negative integers
- `PositiveCentsSchema` - positive integers only

Total balance is always computed, never stored.

## Improvements With More Time

1. **Testing** - Unit tests for money utils, integration tests for invest flow
2. **Error handling** - Per-feature error boundaries instead of global catch-all
3. **Offline support** - TanStack Query persistence + optimistic queue
