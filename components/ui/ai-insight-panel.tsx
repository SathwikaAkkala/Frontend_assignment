export function AIInsightPanel({ insights }: { insights: string[] }) {
  return (
    <section className="rounded-2xl border border-cyan-100 bg-cyan-50/80 p-5">
      <p className="text-xs uppercase tracking-wide text-cyan-700">AI Insight</p>
      <ul className="mt-3 space-y-2 text-sm text-cyan-900">
        {insights.map((insight) => (
          <li key={insight} className="rounded-lg bg-white/80 px-3 py-2">
            {insight}
          </li>
        ))}
      </ul>
    </section>
  );
}
