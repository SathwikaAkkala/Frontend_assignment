interface MetricCardProps {
  title: string;
  value: string;
  delta: string;
  tone?: "default" | "danger" | "success";
}

const toneClass = {
  default: "text-slate-600",
  danger: "text-rose-700",
  success: "text-emerald-700",
};

export function MetricCard({ title, value, delta, tone = "default" }: MetricCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <p className="text-xs uppercase tracking-wide text-slate-500">{title}</p>
      <p className="mt-3 text-2xl font-semibold text-slate-900">{value}</p>
      <p className={`mt-2 text-sm font-medium ${toneClass[tone]}`}>{delta}</p>
    </article>
  );
}
