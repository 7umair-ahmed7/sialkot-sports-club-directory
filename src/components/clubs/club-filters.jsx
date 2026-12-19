"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SORT_OPTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * URL-synced directory filter controls for /clubs and /sports/[slug].
 */
export function ClubFilters({
  basePath = "/clubs",
  categories = [],
  locations = [],
  facilities = [],
  initialFilters = {},
  fixedSport = null,
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [mobileOpen, setMobileOpen] = useState(false);

  const [keyword, setKeyword] = useState(initialFilters.q || "");
  const currentSport = fixedSport || initialFilters.sport || "";
  const currentLocation = initialFilters.location || "";
  const currentFacility = initialFilters.facility || "";
  const currentSort = initialFilters.sort || "featured";

  function updateQuery(nextValues) {
    const merged = {
      q: nextValues.q !== undefined ? nextValues.q : initialFilters.q || "",
      sport: fixedSport ? "" : nextValues.sport !== undefined ? nextValues.sport : currentSport,
      location: nextValues.location !== undefined ? nextValues.location : currentLocation,
      facility: nextValues.facility !== undefined ? nextValues.facility : currentFacility,
      sort: nextValues.sort !== undefined ? nextValues.sort : currentSort,
    };

    const params = new URLSearchParams();
    if (merged.q?.trim()) params.set("q", merged.q.trim());
    if (merged.sport) params.set("sport", merged.sport);
    if (merged.location) params.set("location", merged.location);
    if (merged.facility) params.set("facility", merged.facility);
    if (merged.sort && merged.sort !== "featured") params.set("sort", merged.sort);

    const qs = params.toString();
    startTransition(() => {
      router.push(qs ? `${basePath}?${qs}` : basePath);
    });
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    updateQuery({ q: keyword });
  }

  function handleReset() {
    setKeyword("");
    startTransition(() => {
      router.push(basePath);
    });
  }

  const activeChips = [];
  if (initialFilters.q) {
    activeChips.push({ key: "q", label: `Search: "${initialFilters.q}"` });
  }
  if (!fixedSport && currentSport) {
    const match = categories.find((c) => c.slug === currentSport);
    activeChips.push({ key: "sport", label: `Sport: ${match?.name || currentSport}` });
  }
  if (currentLocation) {
    const match = locations.find((l) => l.slug === currentLocation);
    activeChips.push({ key: "location", label: `Area: ${match?.name || currentLocation}` });
  }
  if (currentFacility) {
    const match = facilities.find((f) => f.slug === currentFacility);
    activeChips.push({ key: "facility", label: `Facility: ${match?.name || currentFacility}` });
  }

  const activeFilterCount =
    (initialFilters.q ? 1 : 0) +
    (!fixedSport && currentSport ? 1 : 0) +
    (currentLocation ? 1 : 0) +
    (currentFacility ? 1 : 0);

  return (
    <div className={cn("space-y-4", isPending && "opacity-75 transition-opacity")}>
      <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <form onSubmit={handleSearchSubmit} className="flex flex-1 gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search club name, address, or area..."
                aria-label="Search clubs"
                className="h-10 w-full rounded-lg border border-border bg-background pl-10 pr-3 text-sm text-foreground placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/25"
              />
            </div>
            <Button type="submit" size="default" className="shrink-0">
              Search
            </Button>
          </form>

          <div className="flex items-center justify-between gap-2 lg:hidden">
            <Button
              type="button"
              variant="outline"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex-1 justify-center"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </Button>

            <select
              value={currentSort}
              onChange={(e) => updateQuery({ sort: e.target.value })}
              aria-label="Sort clubs"
              className="h-10 rounded-lg border border-border bg-card px-3 text-sm text-foreground focus:border-primary focus:outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div
            className={cn(
              "grid gap-2.5 sm:grid-cols-2 lg:flex lg:items-center",
              mobileOpen ? "grid pt-2 border-t border-border lg:border-0 lg:pt-0" : "hidden lg:flex"
            )}
          >
            {!fixedSport && (
              <select
                value={currentSport}
                onChange={(e) => updateQuery({ sport: e.target.value })}
                aria-label="Filter by sport"
                className="h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
              >
                <option value="">All Sports</option>
                {categories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            )}

            <select
              value={currentLocation}
              onChange={(e) => updateQuery({ location: e.target.value })}
              aria-label="Filter by Sialkot area"
              className="h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
            >
              <option value="">All Sialkot Areas</option>
              {locations.map((loc) => (
                <option key={loc.slug} value={loc.slug}>
                  {loc.name}
                </option>
              ))}
            </select>

            <select
              value={currentFacility}
              onChange={(e) => updateQuery({ facility: e.target.value })}
              aria-label="Filter by facility"
              className="h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
            >
              <option value="">Any Facility</option>
              {facilities.map((fac) => (
                <option key={fac.slug} value={fac.slug}>
                  {fac.name}
                </option>
              ))}
            </select>

            <select
              value={currentSort}
              onChange={(e) => updateQuery({ sort: e.target.value })}
              aria-label="Sort results"
              className="hidden h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none lg:block"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">Active filters:</span>
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => {
                if (chip.key === "q") setKeyword("");
                updateQuery({ [chip.key]: "" });
              }}
              className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-accent px-3 py-1 text-xs font-medium text-accent-foreground transition-colors hover:bg-emerald-100"
            >
              {chip.label}
              <X className="h-3 w-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-muted-foreground hover:text-secondary"
          >
            <RotateCcw className="h-3 w-3" />
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}
