"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Bar,
  BarChart,
  Legend,
} from "recharts";
import { formatShortDate } from "@/utils/format";

interface TrendPoint {
  date: string;
  total: number;
  flagged: number;
}

function formatTooltipLabel(label: unknown) {
  if (typeof label !== "string") {
    return "";
  }
  return formatShortDate(label);
}

export function TransactionTrendChart({ data }: { data: TrendPoint[] }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
      <p className="mb-3 text-sm font-semibold text-slate-900">Transaction Trend (14 days)</p>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="trend" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0891b2" stopOpacity={0.5} />
                <stop offset="95%" stopColor="#0891b2" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" />
            <XAxis dataKey="date" tickFormatter={formatShortDate} />
            <YAxis />
            <Tooltip labelFormatter={formatTooltipLabel} />
            <Area type="monotone" dataKey="total" stroke="#0e7490" fill="url(#trend)" strokeWidth={2.5} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function FraudAnomalyChart({ data }: { data: TrendPoint[] }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
      <p className="mb-3 text-sm font-semibold text-slate-900">Anomaly Detection</p>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" />
            <XAxis dataKey="date" tickFormatter={formatShortDate} />
            <YAxis allowDecimals={false} />
            <Tooltip labelFormatter={formatTooltipLabel} />
            <Legend />
            <Bar dataKey="flagged" fill="#f97316" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
