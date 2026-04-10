import Image from "next/image";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 lg:hidden">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-cyan-700 text-xs font-bold text-white">
            FD
          </div>
          <p className="text-sm font-semibold text-slate-900">FinGuard</p>
        </div>

        <form
          action="/transactions"
          method="get"
          className="hidden sm:flex sm:flex-1 sm:justify-center lg:justify-start"
        >
          <div className="flex w-full max-w-md items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5">
            <input
              name="search"
              aria-label="Search transactions"
              placeholder="Search transactions, references, merchants..."
              className="w-full bg-transparent px-1.5 text-sm text-slate-700 placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-md bg-cyan-700 px-2.5 py-1 text-xs font-medium text-white"
            >
              Search
            </button>
          </div>
        </form>

        <div className="flex items-center gap-3">
          <Link
            href="/alerts"
            className="rounded-md border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800"
          >
            View Alerts
          </Link>
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1 sm:flex">
            <Image src="/next.svg" alt="Avatar" width={22} height={22} className="h-[22px] w-[22px]" />
            <span className="pr-1 text-xs font-medium text-slate-700">Risk Ops</span>
          </div>
        </div>
      </div>
    </header>
  );
}
