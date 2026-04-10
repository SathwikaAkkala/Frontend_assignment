"use client";

import { create } from "zustand";
import type { FraudAssessment, Transaction, TransactionsFilters } from "@/types/transaction";
import { assessFraudRisk } from "@/utils/fraud";
import { applyTransactionFilters } from "@/utils/mock-data";

interface UIState {
  isLoading: boolean;
  error: string | null;
  page: number;
  pageSize: number;
}

interface TransactionRow {
  transaction: Transaction;
  risk: FraudAssessment;
}

interface TransactionStoreState {
  transactions: Transaction[];
  filtered: Transaction[];
  alerts: TransactionRow[];
  filters: TransactionsFilters;
  ui: UIState;
  initialize: (transactions: Transaction[], initialFilters?: Partial<TransactionsFilters>) => void;
  fetchTransactions: () => Promise<void>;
  setFilters: (filters: Partial<TransactionsFilters>) => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
}

const defaultFilters: TransactionsFilters = {
  search: "",
  status: "all",
};

function deriveRows(data: Transaction[]): TransactionRow[] {
  return data.map((transaction) => ({
    transaction,
    risk: assessFraudRisk(transaction, data),
  }));
}

function buildAlerts(rows: TransactionRow[]): TransactionRow[] {
  return rows
    .filter((item) => item.risk.level !== "Low")
    .sort((a, b) => b.risk.score - a.risk.score);
}

export const useTransactionStore = create<TransactionStoreState>((set, get) => ({
  transactions: [],
  filtered: [],
  alerts: [],
  filters: defaultFilters,
  ui: {
    isLoading: false,
    error: null,
    page: 1,
    pageSize: 12,
  },
  initialize: (transactions, initialFilters) => {
    const filters = {
      ...defaultFilters,
      ...initialFilters,
    };
    const filtered = applyTransactionFilters(transactions, filters);
    const rows = deriveRows(filtered);

    set({
      transactions,
      filtered,
      alerts: buildAlerts(rows),
      filters,
      ui: { ...get().ui, error: null },
    });
  },
  fetchTransactions: async () => {
    set({ ui: { ...get().ui, isLoading: true, error: null } });
    try {
      const response = await fetch("/api/transactions?limit=250", { cache: "no-store" });
      if (!response.ok) {
        throw new Error("Unable to fetch transactions.");
      }

      const payload = (await response.json()) as { items: Transaction[] };
      const transactions = payload.items;
      const filtered = applyTransactionFilters(transactions, get().filters);
      const rows = deriveRows(filtered);

      set({
        transactions,
        filtered,
        alerts: buildAlerts(rows),
        ui: { ...get().ui, isLoading: false, error: null },
      });
    } catch (error) {
      set({
        ui: {
          ...get().ui,
          isLoading: false,
          error: error instanceof Error ? error.message : "Unexpected error",
        },
      });
    }
  },
  setFilters: (incoming) => {
    const filters = {
      ...get().filters,
      ...incoming,
    };
    const filtered = applyTransactionFilters(get().transactions, filters);
    const rows = deriveRows(filtered);

    set({
      filters,
      filtered,
      alerts: buildAlerts(rows),
      ui: { ...get().ui, page: 1 },
    });
  },
  setPage: (page) => {
    set({ ui: { ...get().ui, page: Math.max(1, page) } });
  },
  resetFilters: () => {
    const filtered = applyTransactionFilters(get().transactions, defaultFilters);
    const rows = deriveRows(filtered);
    set({
      filters: defaultFilters,
      filtered,
      alerts: buildAlerts(rows),
      ui: { ...get().ui, page: 1 },
    });
  },
}));
