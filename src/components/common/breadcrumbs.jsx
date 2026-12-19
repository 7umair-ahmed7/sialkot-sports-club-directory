import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

/**
 * Accessible breadcrumb navigation trail.
 * @param {{ items: Array<{ label: string, href?: string }> }} props
 */
export function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
      <Link
        href="/"
        className="inline-flex items-center gap-1 transition-colors hover:text-primary"
      >
        <Home className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>

      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            {isLast || !item.href ? (
              <span
                aria-current={isLast ? "page" : undefined}
                className="font-medium text-secondary line-clamp-1"
              >
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className="transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
