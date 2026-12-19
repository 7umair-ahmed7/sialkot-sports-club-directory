export default function ClubProfileLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 h-4 w-48 animate-pulse rounded bg-slate-200" />

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="aspect-[16/9] w-full animate-pulse rounded-2xl bg-slate-200" />
          <div className="space-y-3">
            <div className="flex gap-2">
              <div className="h-6 w-24 animate-pulse rounded-full bg-slate-200" />
              <div className="h-6 w-28 animate-pulse rounded-full bg-slate-200" />
            </div>
            <div className="h-10 w-80 max-w-full animate-pulse rounded-lg bg-slate-200" />
            <div className="h-5 w-full animate-pulse rounded bg-slate-200" />
            <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
          </div>
          <div className="space-y-3 border-t border-border pt-8">
            <div className="h-6 w-40 animate-pulse rounded bg-slate-200" />
            <div className="h-24 w-full animate-pulse rounded-xl bg-slate-200" />
          </div>
        </div>

        <div className="space-y-6">
          <div className="h-80 w-full animate-pulse rounded-xl border border-border bg-card p-6">
            <div className="space-y-4">
              <div className="h-6 w-40 rounded bg-slate-200" />
              <div className="h-11 w-full rounded-lg bg-slate-200" />
              <div className="h-11 w-full rounded-lg bg-slate-200" />
              <div className="h-20 w-full rounded-lg bg-slate-100" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
