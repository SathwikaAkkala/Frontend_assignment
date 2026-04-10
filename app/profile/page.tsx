import { formatCurrency } from "@/utils/format";
import { fetchDashboardData } from "@/utils/server-data";

export const revalidate = 300;

export default async function ProfilePage() {
  const data = await fetchDashboardData();

  return (
    <div className="space-y-6">
      <section>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">User Profile</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">Risk Operations Analyst</h1>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">Account Details</h2>
          <dl className="mt-3 space-y-2 text-sm text-slate-700">
            <div className="flex justify-between">
              <dt>Team</dt>
              <dd>Fraud Monitoring</dd>
            </div>
            <div className="flex justify-between">
              <dt>Region</dt>
              <dd>North America</dd>
            </div>
            <div className="flex justify-between">
              <dt>Role</dt>
              <dd>Senior Analyst</dd>
            </div>
          </dl>
        </article>

        <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">Activity Summary</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>Transactions monitored: {data.totalTransactions}</li>
            <li>Flagged incidents: {data.flaggedTransactions}</li>
            <li>Current net balance: {formatCurrency(data.totalBalance)}</li>
          </ul>
        </article>
      </section>
    </div>
  );
}
