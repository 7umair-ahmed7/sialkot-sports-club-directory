import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/common/section-header";
import { ClubCard } from "@/components/clubs/club-card";

export function RelatedClubs({ clubs = [] }) {
  if (!clubs || clubs.length === 0) return null;

  return (
    <section className="mt-16 border-t border-border pt-12">
      <SectionHeader
        title="Similar Clubs in Sialkot"
        subtitle="Other approved clubs and academies offering similar sports or nearby."
        action={
          <Link
            href="/clubs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover"
          >
            Explore all clubs
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {clubs.map((club) => (
          <ClubCard key={club.id || club.slug} club={club} />
        ))}
      </div>
    </section>
  );
}
