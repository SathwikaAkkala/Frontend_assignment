import { cn } from "@/utils/format";

const levelStyles = {
  Low: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Medium: "bg-amber-100 text-amber-800 border-amber-200",
  High: "bg-rose-100 text-rose-700 border-rose-200",
};

export function RiskBadge({ level }: { level: "Low" | "Medium" | "High" }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold",
        levelStyles[level],
      )}
    >
      {level}
    </span>
  );
}
