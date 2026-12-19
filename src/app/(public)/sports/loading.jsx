export default function SportsLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 h-4 w-28 animate-pulse rounded bg-slate-200" />
      <div className="mb-10 space-y-3">
        <div className="h-9 w-72 animate-pulse rounded-lg bg-slate-200" />
        <div className="h-5 w-96 max-w-full animate-pulse rounded bg-slate-200" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-48 animate-pulse rounded-xl border border-border bg-card p-6"
          >
            <div className="flex justify-between">
              <div className="h-11 w-11 rounded-xl bg-slate-200" />
              <div className="h-6 w-16 rounded-full bg-slate-200" />
            </div>
            <div className="mt-5 h-5 w-36 rounded bg-slate-200" />
            <div className="mt-2 h-4 w-full rounded bg-slate-200" />
          </div>
        ))}
      </div>
    </div>
  );
}
