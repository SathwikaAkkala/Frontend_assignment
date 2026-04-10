"use client";

import { useMemo } from "react";
import { useTransactionStore } from "@/store/transactions-store";
import { assessFraudRisk } from "@/utils/fraud";

export function usePaginatedRows() {
  const filtered = useTransactionStore((state) => state.filtered);
  const page = useTransactionStore((state) => state.ui.page);
  const pageSize = useTransactionStore((state) => state.ui.pageSize);

  return useMemo(() => {
    const start = (page - 1) * pageSize;
    const paged = filtered.slice(start, start + pageSize);

    return {
      rows: paged.map((transaction) => ({
        transaction,
        risk: assessFraudRisk(transaction, filtered),
      })),
      totalPages: Math.max(1, Math.ceil(filtered.length / pageSize)),
      total: filtered.length,
    };
  }, [filtered, page, pageSize]);
}
