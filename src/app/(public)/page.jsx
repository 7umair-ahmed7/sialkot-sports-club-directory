import Link from "next/link";
import { ShieldCheck, MapPin, ArrowRight, Database, Compass } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/common/section-header";
import { HeroSearch } from "@/components/home/hero-search";
import { CategoryGrid } from "@/components/categories/category-grid";
import { ClubGrid } from "@/components/clubs/club-grid";
import { getApprovedClubs, getDirectoryStats } from "@/lib/queries/clubs";
import { getLocations, getSportsCategories } from "@/lib/queries/reference";
import { cn, isDatabaseConfigured } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SITE_CONFIG.fullTitle} — Discover Clubs & Academies`,
    description: SITE_CONFIG.description,
    url: "/",
  },
};

export default async function HomePage() {
  const dbReady = isDatabaseConfigured();
  const [stats, categories, locations, featuredResult] = await Promise.all([
    getDirectoryStats(),
    getSportsCategories(),
    getLocations(),
    getApprovedClubs({ featuredOnly: true, limit: 6 }),
  ]);

  let spotlightClubs = featuredResult.clubs;
  if (spotlightClubs.length === 0 && dbReady) {
    const latestResult = await getApprovedClubs({ sort: "newest", limit: 6 });
    spotlightClubs = latestResult.clubs;
  }

  const previewCategories =
    categories.length > 0
      ? categories.slice(0, 6)
      : [
          { slug: "cricket", name: "Cricket", icon: "Target", description: "Nets, grounds & coaching academies", clubCount: 0 },
          { slug: "football", name: "Football", icon: "Dribbble", description: "Grass pitches & floodlit futsal", clubCount: 0 },
          { slug: "badminton", name: "Badminton", icon: "Feather", description: "Indoor wooden & synthetic courts", clubCount: 0 },
          { slug: "tennis", name: "Tennis", icon: "Disc", description: "Clay & hard courts across Sialkot", clubCount: 0 },
          { slug: "hockey", name: "Hockey", icon: "Flag", description: "Community grounds & youth clubs", clubCount: 0 },
          { slug: "swimming", name: "Swimming", icon: "WavesLadder", description: "Pools & lap training facilities", clubCount: 0 },
        ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-secondary text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.22),transparent_48%)]" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <Badge className="border-emerald-500/30 bg-emerald-500/15 text-emerald-300">
              <MapPin className="h-3.5 w-3.5" />
              Sialkot, Punjab — Community Sports Directory
            </Badge>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Discover Sports Clubs &amp; Academies in{" "}
              <span className="text-emerald-400">Sialkot</span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Find cricket academies, futsal arenas, indoor badminton courts,
              tennis clubs, and training facilities near your neighborhood—all in
              one trusted, admin-reviewed directory.
            </p>

            <HeroSearch categories={categories} locations={locations} />

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs text-slate-300 sm:text-sm">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Every listing reviewed by admin before publishing
              </span>
              {dbReady && stats.clubCount > 0 && (
                <span>
                  <strong className="text-white">{stats.clubCount}</strong> approved clubs
                  across <strong className="text-white">{stats.locationCount}</strong> areas
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Setup notice shown only before Supabase credentials are added */}
      {!dbReady && (
        <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Database className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <p className="font-semibold">Connect Supabase to Display Seeded Listings</p>
                <p className="mt-0.5 text-amber-800">
                  Add your Supabase credentials in <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">.env</code>,
                  then run <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">npm run db:push</code> and{" "}
                  <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">npm run db:seed</code>.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Sports Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          title="Browse by Sport"
          subtitle="Explore dedicated academies, courts, and grounds across Sialkot."
          action={
            <Link
              href="/sports"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover"
            >
              View all sports
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="mt-8">
          <CategoryGrid categories={previewCategories} />
        </div>
      </section>

      {/* Featured Clubs */}
      <section className="border-y border-border bg-white/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Featured Sports Clubs"
            subtitle="Explore popular clubs and training centers around Sialkot."
            action={
              <Link
                href="/clubs"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover"
              >
                Explore full directory
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-8">
            <ClubGrid
              clubs={spotlightClubs}
              emptyTitle="No approved clubs published yet"
              emptyDescription="Seed demo data or approve your first club submission to see clubs featured here."
              resetHref="/submit"
              resetLabel="Register a Club"
            />
          </div>
        </div>
      </section>

      {/* Explore by Sialkot Area */}
      {locations.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeader
            title="Explore by Sialkot Area"
            subtitle="Jump straight to clubs and academies near your neighborhood."
            action={
              <Link
                href="/clubs"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover"
              >
                <Compass className="h-4 w-4" />
                Filter all locations
              </Link>
            }
          />

          <div className="mt-6 flex flex-wrap gap-3">
            {locations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/clubs?location=${loc.slug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-secondary shadow-sm transition-colors hover:border-primary/40 hover:bg-accent hover:text-accent-foreground"
              >
                <MapPin className="h-4 w-4 text-primary" />
                <span>{loc.name}</span>
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-muted-foreground">
                  {loc.clubCount}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Register Club CTA */}
      <section className="mx-auto max-w-7xl px-4 py-12 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-emerald-200 bg-accent px-6 py-10 sm:px-10 sm:py-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-secondary sm:text-3xl">
                Run a Sports Club or Academy in Sialkot?
              </h2>
              <p className="text-sm text-slate-700 sm:text-base">
                Submit your club profile for free. Our admin team reviews every
                submission to keep the directory accurate and trustworthy.
              </p>
            </div>
            <Link
              href="/submit"
              className={cn(buttonVariants({ variant: "default", size: "lg" }))}
            >
              Register Your Club
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
