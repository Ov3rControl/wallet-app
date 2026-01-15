import { z } from 'zod';

export const CurrencyConfig = {
  SAR: { code: 'SAR', minorUnits: 2, symbol: 'SAR' },
  USD: { code: 'USD', minorUnits: 2, symbol: '$' },
} as const;

export type CurrencyCode = keyof typeof CurrencyConfig;

export const CentsSchema = z
  .int({ error: 'Must be a valid integer' })
  .nonnegative({ error: 'Amount cannot be negative' });

export type Cents = z.infer<typeof CentsSchema>;

export const PositiveCentsSchema = z
  .int({ error: 'Must be a valid integer' })
  .positive({ error: 'Amount must be greater than zero' });

export type PositiveCents = z.infer<typeof PositiveCentsSchema>;

export const formatCurrency = (
  cents: Cents,
  currencyCode: CurrencyCode = 'SAR',
): string => {
  const config = CurrencyConfig[currencyCode];
  const divisor = Math.pow(10, config.minorUnits);
  const amount = cents / divisor;

  const formatted = new Intl.NumberFormat('en-SA', {
    minimumFractionDigits: config.minorUnits,
    maximumFractionDigits: config.minorUnits,
  }).format(amount);

  return `${formatted} ${config.symbol}`;
};

export const centsToAmount = (
  cents: Cents,
  currencyCode: CurrencyCode = 'SAR',
): number => {
  const config = CurrencyConfig[currencyCode];
  const divisor = Math.pow(10, config.minorUnits);
  return cents / divisor;
};

export const amountToCents = (
  amount: number,
  currencyCode: CurrencyCode = 'SAR',
): Cents => {
  const config = CurrencyConfig[currencyCode];
  const multiplier = Math.pow(10, config.minorUnits);
  return Math.round(amount * multiplier);
};

export const formatDate = (isoDate: string): string => {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(isoDate));
};

export const formatRelativeTime = (isoDate: string): string => {
  const now = new Date();
  const date = new Date(isoDate);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    if (diffHours === 0) {
      const diffMinutes = Math.floor(diffMs / (1000 * 60));
      return diffMinutes <= 1 ? 'Just now' : `${diffMinutes} minutes ago`;
    }
    return diffHours === 1 ? '1 hour ago' : `${diffHours} hours ago`;
  }
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;

  return formatDate(isoDate);
};

export const calculateProjectedReturn = (
  investmentCents: Cents,
  annualReturnPercent: number,
  durationMonths: number,
): Cents => {
  const monthlyRate = annualReturnPercent / 100 / 12;
  const totalReturn = investmentCents * monthlyRate * durationMonths;
  return Math.round(totalReturn);
};
