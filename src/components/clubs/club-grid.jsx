import { ClubCard } from "@/components/clubs/club-card";
import { EmptyState } from "@/components/common/empty-state";

export function ClubGrid({
  clubs = [],
  emptyTitle = "No matching clubs found",
  emptyDescription = "Try clearing some filters or searching for another sport or Sialkot area.",
  resetHref = "/clubs",
  resetLabel = "View all clubs",
}) {
  if (!clubs || clubs.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        actionHref={resetHref}
        actionLabel={resetLabel}
      />
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {clubs.map((club) => (
        <ClubCard key={club.id || club.slug} club={club} />
      ))}
    </div>
  );
}
