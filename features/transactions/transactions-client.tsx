"use client";

import { useEffect } from "react";
import type { Transaction } from "@/types/transaction";
import type { TransactionsFilters } from "@/types/transaction";
import { useTransactionStore } from "@/store/transactions-store";
import { usePaginatedRows } from "@/hooks/use-paginated-rows";
import { EmptyState } from "@/components/ui/empty-state";
import { TransactionsTable } from "@/components/ui/transactions-table";

interface TransactionsClientProps {
  initialTransactions: Transaction[];
  initialFilters: TransactionsFilters;
}

export function TransactionsClient({ initialTransactions, initialFilters }: TransactionsClientProps) {
  const initialize = useTransactionStore((state) => state.initialize);
  const setFilters = useTransactionStore((state) => state.setFilters);
  const resetFilters = useTransactionStore((state) => state.resetFilters);
  const setPage = useTransactionStore((state) => state.setPage);
  const page = useTransactionStore((state) => state.ui.page);
  const filters = useTransactionStore((state) => state.filters);

  const { rows, totalPages, total } = usePaginatedRows();

  useEffect(() => {
    initialize(initialTransactions, initialFilters);
  }, [initialize, initialTransactions, initialFilters]);

  return (
    <section className="space-y-4">
      <div className="grid gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
        <input
          className="rounded-md border border-slate-200 px-3 py-2 text-sm"
          placeholder="Search reference / merchant"
          value={filters.search}
          onChange={(event) => setFilters({ search: event.target.value })}
        />
        <input
          className="rounded-md border border-slate-200 px-3 py-2 text-sm"
          type="date"
          value={filters.dateFrom ?? ""}
          onChange={(event) => setFilters({ dateFrom: event.target.value || undefined })}
        />
        <input
          className="rounded-md border border-slate-200 px-3 py-2 text-sm"
          type="date"
          value={filters.dateTo ?? ""}
          onChange={(event) => setFilters({ dateTo: event.target.value || undefined })}
        />
        <input
          className="rounded-md border border-slate-200 px-3 py-2 text-sm"
          type="number"
          placeholder="Min amount"
          value={filters.minAmount ?? ""}
          onChange={(event) =>
            setFilters({ minAmount: event.target.value ? Number(event.target.value) : undefined })
          }
        />
        <select
          className="rounded-md border border-slate-200 px-3 py-2 text-sm"
          value={filters.status ?? "all"}
          onChange={(event) =>
            setFilters({
              status: event.target.value as "all" | "completed" | "pending" | "failed",
            })
          }
        >
          <option value="all">All Status</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
        </select>
        <button
          type="button"
          onClick={resetFilters}
          className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700"
        >
          Reset Filters
        </button>
      </div>

      <p className="text-sm text-slate-600">Showing {total} transactions</p>

      {rows.length === 0 ? (
        <EmptyState title="No transactions found" description="Try adjusting search and filters." />
      ) : (
        <TransactionsTable rows={rows} />
      )}

      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-600">
          Page {page} of {totalPages}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPage(page - 1)}
            disabled={page <= 1}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 disabled:opacity-50"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => setPage(page + 1)}
            disabled={page >= totalPages}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
