import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

function buildPageHref(basePath, currentParams, targetPage) {
  const params = new URLSearchParams();
  Object.entries(currentParams || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "" && key !== "page") {
      params.set(key, String(value));
    }
  });
  if (targetPage > 1) {
    params.set("page", String(targetPage));
  }
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export function Pagination({ basePath = "/clubs", searchParams = {}, page = 1, totalPages = 1 }) {
  if (!totalPages || totalPages <= 1) return null;

  const pages = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-1.5">
      {page > 1 ? (
        <Link
          href={buildPageHref(basePath, searchParams, page - 1)}
          className="inline-flex h-9 items-center gap-1 rounded-lg border border-border bg-card px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          <ChevronLeft className="h-4 w-4" />
          Prev
        </Link>
      ) : (
        <span className="inline-flex h-9 items-center gap-1 rounded-lg border border-border bg-muted/50 px-3 text-sm font-medium text-slate-400">
          <ChevronLeft className="h-4 w-4" />
          Prev
        </span>
      )}

      {start > 1 && (
        <>
          <Link
            href={buildPageHref(basePath, searchParams, 1)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-sm font-medium hover:bg-muted"
          >
            1
          </Link>
          {start > 2 && <span className="px-1 text-slate-400">...</span>}
        </>
      )}

      {pages.map((p) => (
        <Link
          key={p}
          href={buildPageHref(basePath, searchParams, p)}
          aria-current={p === page ? "page" : undefined}
          className={cn(
            "inline-flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-semibold transition-colors",
            p === page
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-foreground hover:bg-muted"
          )}
        >
          {p}
        </Link>
      ))}

      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span className="px-1 text-slate-400">...</span>}
          <Link
            href={buildPageHref(basePath, searchParams, totalPages)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-sm font-medium hover:bg-muted"
          >
            {totalPages}
          </Link>
        </>
      )}

      {page < totalPages ? (
        <Link
          href={buildPageHref(basePath, searchParams, page + 1)}
          className="inline-flex h-9 items-center gap-1 rounded-lg border border-border bg-card px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Link>
      ) : (
        <span className="inline-flex h-9 items-center gap-1 rounded-lg border border-border bg-muted/50 px-3 text-sm font-medium text-slate-400">
          Next
          <ChevronRight className="h-4 w-4" />
        </span>
      )}
    </nav>
  );
}
