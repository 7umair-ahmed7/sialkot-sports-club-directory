import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { DynamicIcon } from "@/components/common/sport-icon";
import { ClubFilters } from "@/components/clubs/club-filters";
import { ClubGrid } from "@/components/clubs/club-grid";
import { Pagination } from "@/components/common/pagination";
import { getApprovedClubs } from "@/lib/queries/clubs";
import {
  getFacilities,
  getLocations,
  getSportCategoryBySlug,
} from "@/lib/queries/reference";
import { clubFilterSchema } from "@/lib/validators/club";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = await getSportCategoryBySlug(slug);

  if (!category) {
    return { title: "Sport Not Found" };
  }

  const description =
    category.description ||
    `Discover approved ${category.name} clubs, courts, and training academies in Sialkot, Pakistan.`;

  return {
    title: `${category.name} Clubs & Academies in Sialkot`,
    description,
    alternates: {
      canonical: `/sports/${category.slug}`,
    },
    openGraph: {
      title: `${category.name} Clubs & Academies in Sialkot`,
      description,
      url: `/sports/${category.slug}`,
    },
    twitter: {
      card: "summary",
      title: `${category.name} Clubs & Academies in Sialkot`,
      description,
    },
  };
}

export default async function SportCategoryDetailPage({ params, searchParams }) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;

  const category = await getSportCategoryBySlug(slug);
  if (!category) {
    notFound();
  }

  const parsedFilters = clubFilterSchema.safeParse({
    q: resolvedSearchParams.q,
    location: resolvedSearchParams.location,
    facility: resolvedSearchParams.facility,
    sort: resolvedSearchParams.sort,
    page: resolvedSearchParams.page,
  });

  const filters = parsedFilters.success
    ? parsedFilters.data
    : { sort: "featured", page: 1, limit: 12 };

  const [clubsResult, locations, facilities] = await Promise.all([
    getApprovedClubs({
      ...filters,
      sport: category.slug,
    }),
    getLocations(),
    getFacilities(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Sports", href: "/sports" },
          { label: category.name },
        ]}
      />

      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex items-start gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary">
            <DynamicIcon name={category.icon} className="h-7 w-7" />
          </span>
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">
                {category.name} in Sialkot
              </h1>
              <Badge variant="default">
                {category.clubCount} {category.clubCount === 1 ? "club" : "clubs"}
              </Badge>
            </div>
            {category.description && (
              <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
                {category.description}
              </p>
            )}
          </div>
        </div>

        <Link
          href="/sports"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover"
        >
          <ArrowLeft className="h-4 w-4" />
          All sports
        </Link>
      </div>

      <div className="space-y-8">
        <ClubFilters
          basePath={`/sports/${category.slug}`}
          locations={locations}
          facilities={facilities}
          initialFilters={filters}
          fixedSport={category.slug}
        />

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <p>
            Showing <strong className="text-secondary">{clubsResult.clubs.length}</strong>{" "}
            of <strong className="text-secondary">{clubsResult.meta.total}</strong>{" "}
            approved {category.name.toLowerCase()} {clubsResult.meta.total === 1 ? "club" : "clubs"}
          </p>
        </div>

        <ClubGrid
          clubs={clubsResult.clubs}
          emptyTitle={`No ${category.name} clubs matched your filters`}
          emptyDescription={`Try clearing location or facility filters, or register a ${category.name} club in Sialkot.`}
          resetHref={`/sports/${category.slug}`}
          resetLabel={`Reset ${category.name} filters`}
        />

        <Pagination
          basePath={`/sports/${category.slug}`}
          searchParams={resolvedSearchParams}
          page={clubsResult.meta.page}
          totalPages={clubsResult.meta.totalPages}
        />
      </div>
    </div>
  );
}
