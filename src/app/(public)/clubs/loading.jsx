export default function ClubsLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 h-4 w-36 animate-pulse rounded bg-slate-200" />
      <div className="mb-8 space-y-3">
        <div className="h-9 w-72 animate-pulse rounded-lg bg-slate-200" />
        <div className="h-5 w-96 max-w-full animate-pulse rounded bg-slate-200" />
      </div>

      <div className="mb-8 h-18 animate-pulse rounded-2xl border border-border bg-card" />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-xl border border-border bg-card"
          >
            <div className="aspect-[16/10] w-full animate-pulse bg-slate-200" />
            <div className="space-y-3 p-5">
              <div className="h-3 w-24 animate-pulse rounded bg-slate-200" />
              <div className="h-5 w-48 animate-pulse rounded bg-slate-200" />
              <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
              <div className="flex gap-2 pt-2">
                <div className="h-5 w-16 animate-pulse rounded-full bg-slate-200" />
                <div className="h-5 w-16 animate-pulse rounded-full bg-slate-200" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
