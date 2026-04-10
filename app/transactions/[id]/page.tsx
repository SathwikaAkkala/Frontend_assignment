import { notFound } from "next/navigation";
import { FraudStatusPill } from "@/components/ui/fraud-status-pill";
import { RiskBadge } from "@/components/ui/risk-badge";
import { formatCurrency, formatDateTime } from "@/utils/format";
import { fetchTransactionDetail } from "@/utils/server-data";
import { getAllTransactions } from "@/utils/mock-data";

interface TransactionDetailProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return getAllTransactions()
    .slice(0, 40)
    .map((txn) => ({ id: txn.id }));
}

export const revalidate = 300;

export default async function TransactionDetailPage({ params }: TransactionDetailProps) {
  const { id } = await params;
  const data = await fetchTransactionDetail(id);

  if (!data) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <section>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Transaction Detail</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">{data.transaction.reference}</h1>
      </section>

      <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Full Details</h2>
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-slate-500">Account</dt>
              <dd className="font-medium text-slate-900">{data.transaction.accountName}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Amount</dt>
              <dd className="font-medium text-slate-900">{formatCurrency(data.transaction.amount)}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Merchant</dt>
              <dd className="font-medium text-slate-900">{data.transaction.merchant}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Location</dt>
              <dd className="font-medium text-slate-900">{data.transaction.location}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Status</dt>
              <dd className="font-medium text-slate-900">{data.transaction.status}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Timestamp</dt>
              <dd className="font-medium text-slate-900">{formatDateTime(data.transaction.timestamp)}</dd>
            </div>
          </dl>
        </article>

        <article className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-slate-500">Fraud Risk Score</p>
          <p className="text-4xl font-bold text-slate-900">{data.risk.score}</p>
          <div className="flex gap-2">
            <RiskBadge level={data.risk.level} />
            <FraudStatusPill status={data.risk.status} />
          </div>
          <ul className="space-y-2 text-sm text-slate-700">
            {data.risk.reasons.length > 0 ? (
              data.risk.reasons.map((reason) => (
                <li key={reason} className="rounded-lg bg-slate-50 px-3 py-2">
                  {reason}
                </li>
              ))
            ) : (
              <li className="rounded-lg bg-slate-50 px-3 py-2">No suspicious patterns found.</li>
            )}
          </ul>
        </article>
      </section>

      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Related Account Activity</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {data.related.map((item) => (
            <li key={item.id} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
              <span>{item.reference}</span>
              <span className="font-medium text-slate-900">{formatCurrency(item.amount)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
