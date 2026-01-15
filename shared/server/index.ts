import {
  Transaction,
  WalletResponseSchema,
  TransactionsResponseSchema,
} from '@/shared/domain/wallet';
import {
  OpportunitiesResponseSchema,
  OpportunityResponseSchema,
} from '@/shared/domain/investments';
import * as db from './db';

const LATENCY = { fast: 200, normal: 400, slow: 600 } as const;

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

type Method = 'GET' | 'POST';

interface Request {
  method: Method;
  path: string;
  body?: unknown;
}

interface Response<T = unknown> {
  ok: boolean;
  status: number;
  data?: T;
  error?: string;
}

const routes: Record<string, (req: Request) => Promise<Response>> = {
  'GET /wallet': async () => {
    await delay(LATENCY.fast);
    const wallet = db.getWallet();
    return { ok: true, status: 200, data: WalletResponseSchema.parse(wallet) };
  },

  'GET /transactions': async () => {
    await delay(LATENCY.normal);
    const transactions = db.getTransactions();
    return { ok: true, status: 200, data: TransactionsResponseSchema.parse(transactions) };
  },

  'GET /opportunities': async () => {
    await delay(LATENCY.fast);
    const opportunities = db.getOpportunities();
    return { ok: true, status: 200, data: OpportunitiesResponseSchema.parse(opportunities) };
  },

  'GET /opportunities/:id': async (req) => {
    await delay(LATENCY.fast);
    const id = req.path.split('/')[2];
    const opportunity = db.getOpportunityById(id);
    if (!opportunity) {
      return { ok: false, status: 404, error: 'Opportunity not found' };
    }
    return { ok: true, status: 200, data: OpportunityResponseSchema.parse(opportunity) };
  },

  'POST /invest': async (req) => {
    await delay(LATENCY.slow);
    const { opportunityId, amount } = req.body as { opportunityId: string; amount: number };

    const opportunity = db.getOpportunityById(opportunityId);
    if (!opportunity) {
      return { ok: false, status: 404, error: 'Opportunity not found' };
    }

    if (amount < opportunity.minimumInvestment) {
      return { ok: false, status: 400, error: `Minimum investment is ${opportunity.minimumInvestment / 100} SAR` };
    }

    const wallet = db.getWallet();
    if (amount > wallet.availableBalance) {
      return { ok: false, status: 400, error: 'Insufficient balance' };
    }

    db.updateWallet({
      availableBalance: wallet.availableBalance - amount,
      investedBalance: wallet.investedBalance + amount,
    });

    const transaction: Transaction = {
      id: db.generateId('txn'),
      type: 'INVEST',
      amount,
      date: new Date().toISOString(),
    };
    db.addTransaction(transaction);

    return { ok: true, status: 200, data: { success: true } };
  },
};

const matchRoute = (method: Method, path: string): string | null => {
  const exact = `${method} ${path}`;
  if (routes[exact]) return exact;

  for (const route of Object.keys(routes)) {
    const [routeMethod, routePath] = route.split(' ');
    if (routeMethod !== method) continue;

    const routeParts = routePath.split('/');
    const pathParts = path.split('/');
    if (routeParts.length !== pathParts.length) continue;

    const matches = routeParts.every((part, i) => part.startsWith(':') || part === pathParts[i]);
    if (matches) return route;
  }

  return null;
};

export const handleRequest = async <T>(req: Request): Promise<Response<T>> => {
  const route = matchRoute(req.method, req.path);
  if (!route) {
    return { ok: false, status: 404, error: 'Not found' };
  }
  return routes[route](req) as Promise<Response<T>>;
};
