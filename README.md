# Wallet & Investment Flow

A React Native mobile investment app built with Expo SDK 54, showcasing modern React patterns and clean architecture.

## Tech Stack

- **Expo SDK 54** + **Expo Router v6** (file-based routing with native tabs)
- **React Native 0.81** + **React 19.1**
- **TanStack Query v5** - Server state management
- **Zod v4** - Runtime schema validation with business invariants
- **Legend List** - High-performance list component
- **TypeScript** - Strict mode enabled
- **pnpm** - Package manager

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm start

# Run on iOS
pnpm ios

# Run on Android
pnpm android
```

## Architecture

```
/app                              # Routes ONLY (Expo Router)
  _layout.tsx                     # Root: QueryClientProvider
  +not-found.tsx                  # Router-level 404
  +error.tsx                      # Router-level error boundary
  (tabs)/
    _layout.tsx                   # Tab navigator
    index.tsx                     # Home screen
    wallet.tsx                    # Wallet screen
  opportunity/
    [id].tsx                      # Investment details

/features                         # Feature modules
  /wallet
    hooks/useWallet.ts
    hooks/useTransactions.ts
    wallet.queryKeys.ts           # Co-located query keys
    wallet.schemas.ts             # Zod schemas with invariants
  /investments
    hooks/useInvestments.ts
    hooks/useInvest.ts            # Mutation with optimistic updates
    investments.queryKeys.ts
    investments.schemas.ts

/shared                           # Cross-feature code
  /components                     # Reusable UI components
  /lib                           # Utilities & API
  /theme                         # Design tokens
```

## State Management

### Server State with TanStack Query

All data fetching uses TanStack Query, treating the mock API as real server state:

```typescript
// Wallet balance query
const { data: wallet, isLoading, error } = useWallet();

// Transactions with select for sorting (keeps screens dumb)
const { data: transactions } = useTransactions();
// Sorting happens in select, not on every render

// Investment mutation with optimistic updates
const investMutation = useInvest();
```

### Optimistic Updates Pattern

The `useInvest` hook implements optimistic updates with rollback:

1. Cancel in-flight queries
2. Snapshot previous state
3. Optimistically update cache
4. On error → rollback
5. On settle → invalidate queries

```typescript
onMutate: async ({ amount }) => {
  await queryClient.cancelQueries({ queryKey: walletKeys.balance() });
  const previousWallet = queryClient.getQueryData(walletKeys.balance());

  // Optimistic update
  queryClient.setQueryData(walletKeys.balance(), {
    availableBalance: previousWallet.availableBalance - amount,
    investedBalance: previousWallet.investedBalance + amount,
  });

  return { previousWallet };
},
onError: (err, vars, context) => {
  // Rollback
  queryClient.setQueryData(walletKeys.balance(), context.previousWallet);
},
```

### Query Keys Co-location

Query keys are co-located with features to prevent collisions at scale:

```typescript
// /features/wallet/wallet.queryKeys.ts
export const walletKeys = {
  all: ['wallet'] as const,
  balance: () => [...walletKeys.all, 'balance'] as const,
  transactions: () => [...walletKeys.all, 'transactions'] as const,
};
```

## Money Handling

### Cents as Integers

All money values are stored as integers (cents) to avoid floating-point errors:

```typescript
// Internal storage (cents)
{ availableBalance: 850000 }  // = 8,500.00 SAR

// Display formatting
formatCurrency(850000);  // "8,500.00 SAR"
```

### Currency-Aware Formatting

The money utility supports multiple currencies with different minor units:

```typescript
const CurrencyConfig = {
  SAR: { code: 'SAR', minorUnits: 2, symbol: 'SAR' },
  USD: { code: 'USD', minorUnits: 2, symbol: '$' },
};
```

### Computed Total (Never Stored)

Total balance is computed, not stored—avoiding redundant state:

```typescript
// STORED (source of truth)
{ availableBalance: 850000, investedBalance: 150000 }

// COMPUTED (in UI/hooks)
const totalBalance = computeTotalBalance(wallet);  // 1000000
```

## Schema Validation with Zod v4

Schemas enforce business invariants, not just types:

```typescript
// Cents: non-negative integer
const CentsSchema = z.int().nonnegative({
  error: 'Amount cannot be negative',
});

// Minimum investment must be positive (not just non-negative)
const OpportunitySchema = z.object({
  minimumInvestment: CentsSchema.refine((v) => v > 0, {
    error: 'Minimum investment must be greater than zero',
  }),
});
```

## Key Patterns Demonstrated

| Pattern | Implementation |
|---------|---------------|
| Server State | TanStack Query for all data fetching |
| Optimistic Updates | `useInvest` mutation with rollback |
| Schema Invariants | Zod `refine()` for business rules |
| Computed State | `computeTotalBalance()` - never store derived data |
| Feature Co-location | Query keys + schemas per feature |
| Select Transform | Sorting in `select`, screens stay dumb |
| Router Error Handling | `+not-found.tsx`, `+error.tsx` |
| Money Safety | Cents as integers, currency-aware formatting |

## Improvements with More Time

1. **Testing** - Unit tests for hooks, integration tests for screens
2. **Error Boundaries** - Component-level error boundaries in addition to router-level
3. **Animations** - Screen transitions and list item animations with Reanimated
4. **Accessibility** - Full a11y audit and screen reader support
5. **i18n** - Internationalization for multi-language support
6. **Offline Support** - Query persistence and offline mutation queue
7. **Analytics** - Track user interactions and investment funnel
8. **Biometric Auth** - Face ID / fingerprint for investment confirmation
