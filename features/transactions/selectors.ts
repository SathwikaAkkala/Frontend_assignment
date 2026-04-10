import type { TransactionsFilters } from "@/types/transaction";

export function parseTransactionsFilters(searchParams: URLSearchParams): {
  filters: TransactionsFilters;
  page: number;
  pageSize: number;
} {
  const minAmount = searchParams.get("minAmount");
  const maxAmount = searchParams.get("maxAmount");

  return {
    filters: {
      search: searchParams.get("search") ?? "",
      dateFrom: searchParams.get("dateFrom") ?? undefined,
      dateTo: searchParams.get("dateTo") ?? undefined,
      minAmount: minAmount ? Number(minAmount) : undefined,
      maxAmount: maxAmount ? Number(maxAmount) : undefined,
      status: (searchParams.get("status") as TransactionsFilters["status"]) ?? "all",
    },
    page: Math.max(1, Number(searchParams.get("page") ?? "1")),
    pageSize: Math.max(1, Number(searchParams.get("pageSize") ?? "12")),
  };
}
