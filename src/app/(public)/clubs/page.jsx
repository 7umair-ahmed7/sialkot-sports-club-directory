import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { ClubFilters } from "@/components/clubs/club-filters";
import { ClubGrid } from "@/components/clubs/club-grid";
import { Pagination } from "@/components/common/pagination";
import { buttonVariants } from "@/components/ui/button";
import { getApprovedClubs } from "@/lib/queries/clubs";
import {
  getFacilities,
  getLocations,
  getSportsCategories,
} from "@/lib/queries/reference";
import { clubFilterSchema } from "@/lib/validators/club";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Explore Sports Clubs in Sialkot",
  description:
    "Search and filter verified sports clubs, gyms, courts, and coaching academies across Sialkot by sport, area, and facilities.",
  alternates: { canonical: "/clubs" },
  openGraph: {
    title: "Explore Sports Clubs in Sialkot",
    description:
      "Search and filter verified sports clubs, gyms, courts, and coaching academies across Sialkot by sport, area, and facilities.",
    url: "/clubs",
  },
};

export default async function ClubsDirectoryPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;

  const parsedFilters = clubFilterSchema.safeParse({
    q: resolvedSearchParams.q,
    sport: resolvedSearchParams.sport,
    location: resolvedSearchParams.location,
    facility: resolvedSearchParams.facility,
    sort: resolvedSearchParams.sort,
    page: resolvedSearchParams.page,
  });

  const filters = parsedFilters.success
    ? parsedFilters.data
    : { sort: "featured", page: 1, limit: 12 };

  const [clubsResult, categories, locations, facilities] = await Promise.all([
    getApprovedClubs(filters),
    getSportsCategories(),
    getLocations(),
    getFacilities(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Explore Clubs" }]} />

      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
            Explore Sialkot Sports Clubs
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Search by club name or filter by sport, Sialkot neighborhood, and
            available facilities.
          </p>
        </div>

        <Link
          href="/submit"
          className={cn(buttonVariants({ variant: "default" }), "shrink-0")}
        >
          <PlusCircle className="h-4 w-4" />
          List Your Club
        </Link>
      </div>

      <div className="space-y-8">
        <ClubFilters
          basePath="/clubs"
          categories={categories}
          locations={locations}
          facilities={facilities}
          initialFilters={filters}
        />

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <p>
            Showing <strong className="text-secondary">{clubsResult.clubs.length}</strong>{" "}
            of <strong className="text-secondary">{clubsResult.meta.total}</strong>{" "}
            approved {clubsResult.meta.total === 1 ? "club" : "clubs"}
          </p>
        </div>

        <ClubGrid clubs={clubsResult.clubs} />

        <Pagination
          basePath="/clubs"
          searchParams={resolvedSearchParams}
          page={clubsResult.meta.page}
          totalPages={clubsResult.meta.totalPages}
        />
      </div>
    </div>
  );
}
