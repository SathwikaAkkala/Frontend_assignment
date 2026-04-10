import Link from "next/link";
import type { FraudAssessment, Transaction } from "@/types/transaction";
import { formatCurrency, formatDateTime } from "@/utils/format";
import { FraudStatusPill } from "@/components/ui/fraud-status-pill";
import { RiskBadge } from "@/components/ui/risk-badge";

interface TransactionsTableProps {
  rows: Array<{ transaction: Transaction; risk: FraudAssessment }>;
}

export function TransactionsTable({ rows }: TransactionsTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Reference</th>
              <th className="px-4 py-3">Account</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Risk</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Time</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ transaction, risk }) => (
              <tr key={transaction.id} className="border-t border-slate-100 hover:bg-cyan-50/40">
                <td className="px-4 py-3 font-medium text-cyan-800">
                  <Link href={`/transactions/${transaction.id}`}>{transaction.reference}</Link>
                </td>
                <td className="px-4 py-3 text-slate-700">{transaction.accountName}</td>
                <td className="px-4 py-3 font-medium text-slate-900">{formatCurrency(transaction.amount)}</td>
                <td className="px-4 py-3">
                  <RiskBadge level={risk.level} />
                </td>
                <td className="px-4 py-3">
                  <FraudStatusPill status={risk.status} />
                </td>
                <td className="px-4 py-3 text-slate-600">{formatDateTime(transaction.timestamp)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
