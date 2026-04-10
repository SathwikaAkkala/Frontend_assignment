import { AIInsightPanel } from "@/components/ui/ai-insight-panel";
import { MetricCard } from "@/components/ui/metric-card";
import { TransactionsTable } from "@/components/ui/transactions-table";
import { FraudAnomalyChart, TransactionTrendChart } from "@/components/charts/transaction-trend-chart";
import { buildDashboardInsights } from "@/features/dashboard/selectors";
import { assessFraudRisk } from "@/utils/fraud";
import { formatCurrency } from "@/utils/format";
import { fetchDashboardData } from "@/utils/server-data";

export const revalidate = 300;

export default async function DashboardPage() {
  const data = await fetchDashboardData();
  const insights = buildDashboardInsights(data.transactions);

  const rows = data.transactions.slice(0, 8).map((transaction) => ({
    transaction,
    risk: assessFraudRisk(transaction, data.transactions),
  }));

  return (
    <div className="space-y-6">
      <section>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Operations Command</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">Banking Transaction & Fraud Detection Dashboard</h1>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard
          title="Total Transactions"
          value={data.totalTransactions.toLocaleString()}
          delta="+8.4% vs last 14 days"
          tone="success"
        />
        <MetricCard
          title="Flagged Transactions"
          value={data.flaggedTransactions.toLocaleString()}
          delta="Requires review by fraud team"
          tone="danger"
        />
        <MetricCard
          title="Net Balance"
          value={formatCurrency(data.totalBalance)}
          delta="Stable cashflow with minor variance"
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <TransactionTrendChart data={data.trends} />
        <FraudAnomalyChart data={data.trends} />
      </section>

      <section className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-900">Recent Transactions</h2>
          <TransactionsTable rows={rows} />
        </div>
        <div className="space-y-4">
          <AIInsightPanel insights={insights.aiInsights} />
          <article className="rounded-2xl border border-slate-200/80 bg-white p-5 text-sm">
            <p className="text-xs uppercase tracking-wide text-slate-500">Fraud Summary</p>
            <div className="mt-3 space-y-2">
              <p className="flex items-center justify-between text-slate-700">
                <span>Low Risk</span>
                <strong>{insights.summary.low}</strong>
              </p>
              <p className="flex items-center justify-between text-amber-700">
                <span>Medium Risk</span>
                <strong>{insights.summary.medium}</strong>
              </p>
              <p className="flex items-center justify-between text-rose-700">
                <span>High Risk</span>
                <strong>{insights.summary.high}</strong>
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
