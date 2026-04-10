"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/utils/format";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/transactions", label: "Transactions" },
  { href: "/alerts", label: "Alerts" },
  { href: "/profile", label: "Profile" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200/80 bg-white/90 p-5 lg:block">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-700 text-sm font-bold text-white">
          FD
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-slate-500">Risk Suite</p>
          <p className="text-sm font-semibold text-slate-900">FinGuard Analytics</p>
        </div>
      </div>

      <nav className="space-y-1">
        {links.map((link) => {
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition",
                active
                  ? "bg-cyan-700 text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
              )}
            >
              <span>{link.label}</span>
              {active ? <span className="text-xs">Active</span> : null}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
