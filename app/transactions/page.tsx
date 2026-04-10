import { TransactionsClient } from "@/features/transactions/transactions-client";
import { parseTransactionsFilters } from "@/features/transactions/selectors";
import { fetchTransactions } from "@/utils/server-data";

interface TransactionsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function TransactionsPage({ searchParams }: TransactionsPageProps) {
  const params = await searchParams;
  const flat = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (typeof value === "string") {
      flat.set(key, value);
    }
  });

  const { filters } = parseTransactionsFilters(flat);
  const result = await fetchTransactions(filters, 1, 250);

  return (
    <div className="space-y-5">
      <section>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Transaction Monitor</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">All Transactions</h1>
      </section>

      <TransactionsClient initialTransactions={result.items} initialFilters={filters} />
    </div>
  );
}
