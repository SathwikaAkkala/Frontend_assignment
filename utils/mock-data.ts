import { addDays, subDays, subHours } from "date-fns";
import type {
  PaginatedTransactions,
  Transaction,
  TransactionsFilters,
} from "@/types/transaction";

const ACCOUNT_NAMES = [
  "Olivia Reed",
  "Noah Patel",
  "Amelia Clark",
  "Ethan Lewis",
  "Sophia Kim",
  "Liam Chen",
  "Ava Martin",
  "Mason Hall",
  "Mia Adams",
  "Lucas Young",
];

const LOCATIONS = ["New York", "San Francisco", "London", "Dubai", "Singapore", "Berlin"];
const MERCHANTS = ["Stripe Billing", "Razorpay Ops", "AWS", "Notion", "Figma", "Google Ads"];
const CHANNELS: Transaction["channel"][] = ["Card", "Bank Transfer", "UPI", "Wire"];
const STATUSES: Transaction["status"][] = ["completed", "pending", "failed"];

const ONE_DAY = 24 * 60 * 60 * 1000;
const TOTAL_TRANSACTIONS = 220;

function seeded(index: number): number {
  const x = Math.sin(index * 91.337) * 10000;
  return x - Math.floor(x);
}

function randomFrom<T>(arr: T[], index: number): T {
  return arr[Math.floor(seeded(index) * arr.length)] ?? arr[0];
}

function generateTransaction(index: number): Transaction {
  const accountIndex = index % ACCOUNT_NAMES.length;
  const accountName = ACCOUNT_NAMES[accountIndex] ?? "Unknown";
  const amountBase = 80 + seeded(index * 3) * 9000;
  const amount = Math.round(amountBase * 100) / 100;
  const timestamp = subHours(subDays(new Date(), Math.floor(index / 6)), index % 24).toISOString();

  return {
    id: `txn_${(index + 1000).toString(16)}`,
    reference: `REF-${(900000 + index).toString()}`,
    accountId: `acc_${(accountIndex + 1).toString().padStart(3, "0")}`,
    accountName,
    amount,
    currency: "USD",
    type: seeded(index) > 0.42 ? "debit" : "credit",
    status: seeded(index * 5) > 0.12 ? randomFrom(STATUSES, index * 7) : "completed",
    location: randomFrom(LOCATIONS, index * 11),
    merchant: randomFrom(MERCHANTS, index * 13),
    timestamp,
    channel: randomFrom(CHANNELS, index * 17),
  };
}

const baseTransactions = Array.from({ length: TOTAL_TRANSACTIONS }, (_, index) =>
  generateTransaction(index),
).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

export function getAllTransactions(): Transaction[] {
  return baseTransactions;
}

export function getTransactionById(id: string): Transaction | undefined {
  return baseTransactions.find((txn) => txn.id === id);
}

export function getRecentTransactions(limit = 8): Transaction[] {
  return baseTransactions.slice(0, limit);
}

export function applyTransactionFilters(
  data: Transaction[],
  filters: TransactionsFilters,
): Transaction[] {
  return data.filter((txn) => {
    const search = filters.search.trim().toLowerCase();
    const inSearch =
      !search ||
      txn.reference.toLowerCase().includes(search) ||
      txn.accountName.toLowerCase().includes(search) ||
      txn.merchant.toLowerCase().includes(search) ||
      txn.location.toLowerCase().includes(search);

    const fromDate = filters.dateFrom ? new Date(filters.dateFrom).getTime() : undefined;
    const toDate = filters.dateTo ? addDays(new Date(filters.dateTo), 1).getTime() : undefined;
    const txnDate = new Date(txn.timestamp).getTime();

    const inDateRange =
      (fromDate === undefined || txnDate >= fromDate) &&
      (toDate === undefined || txnDate < toDate);

    const minOk = filters.minAmount === undefined || txn.amount >= filters.minAmount;
    const maxOk = filters.maxAmount === undefined || txn.amount <= filters.maxAmount;
    const statusOk = !filters.status || filters.status === "all" || txn.status === filters.status;

    return inSearch && inDateRange && minOk && maxOk && statusOk;
  });
}

export function paginateTransactions(
  items: Transaction[],
  page = 1,
  pageSize = 12,
): PaginatedTransactions {
  const safePage = Math.max(1, page);
  const safePageSize = Math.max(1, pageSize);
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / safePageSize));
  const start = (safePage - 1) * safePageSize;
  const pagedItems = items.slice(start, start + safePageSize);

  return {
    items: pagedItems,
    total,
    page: safePage,
    pageSize: safePageSize,
    totalPages,
  };
}

export function getTransactionTrends(data: Transaction[]) {
  const byDay = new Map<string, { date: string; total: number; flagged: number }>();

  data.forEach((txn) => {
    const key = txn.timestamp.slice(0, 10);
    const amount = txn.type === "debit" ? txn.amount : txn.amount * 0.6;
    const current = byDay.get(key) ?? { date: key, total: 0, flagged: 0 };
    current.total += amount;
    if (txn.amount > 5500 || txn.status === "failed") {
      current.flagged += 1;
    }
    byDay.set(key, current);
  });

  return [...byDay.values()]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-14)
    .map((item) => ({
      ...item,
      total: Math.round(item.total),
    }));
}

export function getDailyVolume(data: Transaction[]) {
  const now = Date.now();
  return data.filter((txn) => now - new Date(txn.timestamp).getTime() < ONE_DAY).length;
}
