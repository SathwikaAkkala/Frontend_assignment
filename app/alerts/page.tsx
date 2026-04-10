import { RiskBadge } from "@/components/ui/risk-badge";
import { buildAlertTimeline } from "@/features/alerts/selectors";
import { formatCurrency, formatDateTime } from "@/utils/format";
import { fetchFlaggedAlerts } from "@/utils/server-data";

export const revalidate = 300;

export default async function AlertsPage() {
  const alerts = await fetchFlaggedAlerts();
  const timeline = buildAlertTimeline(alerts);

  return (
    <div className="space-y-6">
      <section>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Fraud Alerts</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">Suspicious Transactions</h1>
      </section>

      <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Reference</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Risk</th>
                <th className="px-4 py-3">Score</th>
                <th className="px-4 py-3">Detected</th>
              </tr>
            </thead>
            <tbody>
              {alerts.map((alert) => (
                <tr key={alert.transaction.id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-medium text-cyan-800">{alert.transaction.reference}</td>
                  <td className="px-4 py-3">{formatCurrency(alert.transaction.amount)}</td>
                  <td className="px-4 py-3">
                    <RiskBadge level={alert.risk.level} />
                  </td>
                  <td className="px-4 py-3 font-semibold">{alert.risk.score}</td>
                  <td className="px-4 py-3 text-slate-600">{formatDateTime(alert.transaction.timestamp)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">Alert History Timeline</h2>
          <ul className="mt-4 space-y-3">
            {timeline.map((item) => (
              <li key={item.id} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                <p className="text-sm font-medium text-slate-900">{item.title}</p>
                <p className="mt-1 text-xs text-slate-600">{item.detail}</p>
                <p className="mt-1 text-xs text-slate-500">{formatDateTime(item.timestamp)}</p>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
