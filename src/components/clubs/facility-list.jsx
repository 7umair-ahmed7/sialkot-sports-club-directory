import { DynamicIcon } from "@/components/common/sport-icon";

export function FacilityList({ facilities = [] }) {
  if (!facilities || facilities.length === 0) return null;

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {facilities.map((facility) => (
        <div
          key={facility.id || facility.slug}
          className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
            <DynamicIcon
              name={facility.icon}
              fallback="CheckCircle2"
              className="h-4 w-4"
            />
          </span>
          <span className="text-sm font-medium text-secondary">
            {facility.name}
          </span>
        </div>
      ))}
    </div>
  );
}
