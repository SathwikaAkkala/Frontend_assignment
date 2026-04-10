import { cn } from "@/utils/format";

const statusStyles = {
  Safe: "bg-emerald-100 text-emerald-700",
  Suspicious: "bg-amber-100 text-amber-800",
  Fraudulent: "bg-rose-100 text-rose-700",
};

export function FraudStatusPill({ status }: { status: "Safe" | "Suspicious" | "Fraudulent" }) {
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", statusStyles[status])}>
      {status}
    </span>
  );
}
