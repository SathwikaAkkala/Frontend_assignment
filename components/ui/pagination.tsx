interface PaginationProps {
  page: number;
  totalPages: number;
  basePath: string;
  query?: Record<string, string | number | undefined>;
}

function toQueryString(query: Record<string, string | number | undefined>) {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });
  return params.toString();
}

export function Pagination({ page, totalPages, basePath, query = {} }: PaginationProps) {
  const prevPage = Math.max(1, page - 1);
  const nextPage = Math.min(totalPages, page + 1);

  const prevParams = toQueryString({ ...query, page: prevPage });
  const nextParams = toQueryString({ ...query, page: nextPage });

  return (
    <div className="mt-5 flex items-center justify-between text-sm">
      <p className="text-slate-600">
        Page {page} of {totalPages}
      </p>
      <div className="flex gap-2">
        <a
          href={`${basePath}?${prevParams}`}
          aria-disabled={page <= 1}
          className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-slate-700"
        >
          Previous
        </a>
        <a
          href={`${basePath}?${nextParams}`}
          aria-disabled={page >= totalPages}
          className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-slate-700"
        >
          Next
        </a>
      </div>
    </div>
  );
}
