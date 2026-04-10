import { NextResponse } from "next/server";
import { assessFraudRisk } from "@/utils/fraud";
import { applyTransactionFilters, getAllTransactions, paginateTransactions } from "@/utils/mock-data";
import type { TransactionsFilters } from "@/types/transaction";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = Number(searchParams.get("limit") ?? "0");
  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "12");

  const filters: TransactionsFilters = {
    search: searchParams.get("search") ?? "",
    dateFrom: searchParams.get("dateFrom") ?? undefined,
    dateTo: searchParams.get("dateTo") ?? undefined,
    minAmount: searchParams.get("minAmount") ? Number(searchParams.get("minAmount")) : undefined,
    maxAmount: searchParams.get("maxAmount") ? Number(searchParams.get("maxAmount")) : undefined,
    status: (searchParams.get("status") as TransactionsFilters["status"]) ?? "all",
  };

  const all = getAllTransactions();
  const filtered = applyTransactionFilters(all, filters);

  if (limit > 0) {
    const items = filtered.slice(0, limit);
    return NextResponse.json({
      items,
      alerts: items.filter((txn) => assessFraudRisk(txn, all).level !== "Low"),
    });
  }

  return NextResponse.json(paginateTransactions(filtered, page, pageSize));
}
