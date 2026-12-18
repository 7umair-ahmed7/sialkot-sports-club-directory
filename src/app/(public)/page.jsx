import Link from "next/link";
import { Search, ShieldCheck, MapPin, ArrowRight, Database } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/common/section-header";
import { getDirectoryStats } from "@/lib/queries/clubs";
import { getSportsCategories } from "@/lib/queries/reference";
import { cn, isDatabaseConfigured } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const dbReady = isDatabaseConfigured();
  const [stats, categories] = await Promise.all([
    getDirectoryStats(),
    getSportsCategories(),
  ]);

  const previewCategories =
    categories.length > 0
      ? categories.slice(0, 6)
      : [
          { slug: "cricket", name: "Cricket", description: "Nets, grounds & coaching academies", clubCount: 0 },
          { slug: "football", name: "Football", description: "Grass pitches & floodlit futsal", clubCount: 0 },
          { slug: "badminton", name: "Badminton", description: "Indoor wooden & synthetic courts", clubCount: 0 },
          { slug: "tennis", name: "Tennis", description: "Clay & hard courts across Sialkot", clubCount: 0 },
          { slug: "hockey", name: "Hockey", description: "Community grounds & youth clubs", clubCount: 0 },
          { slug: "swimming", name: "Swimming", description: "Pools & lap training facilities", clubCount: 0 },
        ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-secondary text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.22),transparent_48%)]" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <Badge className="border-emerald-500/30 bg-emerald-500/15 text-emerald-300">
              <MapPin className="h-3.5 w-3.5" />
              Sialkot, Punjab — Official Community Directory
            </Badge>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Discover Sports Clubs &amp; Academies in{" "}
              <span className="text-emerald-400">Sialkot</span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Find cricket academies, futsal arenas, indoor badminton courts,
              tennis clubs, and training facilities near your neighborhood—all in
              one trusted, moderated directory.
            </p>

            <form
              action="/clubs"
              method="GET"
              className="flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-xl sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  name="q"
                  placeholder="Search club name, sport, or area (e.g. Cantt, Cricket)..."
                  className="h-11 w-full rounded-xl border-0 bg-transparent pl-10 pr-3 text-sm text-foreground placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <button
                type="submit"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "h-11 rounded-xl px-6 text-sm"
                )}
              >
                Search Clubs
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-300 sm:text-sm">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Admin-verified listings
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
                <p className="font-semibold">Phase 1 Foundation Ready — Connect Supabase to Go Live</p>
                <p className="mt-0.5 text-amber-800">
                  Copy <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">.env.example</code> to{" "}
                  <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">.env</code>, add your Supabase
                  keys, then run <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">npm run db:push</code> and{" "}
                  <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">npm run db:seed</code>.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Sports Categories Preview */}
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

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {previewCategories.map((cat) => (
            <Link key={cat.slug} href={`/sports/${cat.slug}`} className="group">
              <Card className="h-full transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-secondary group-hover:text-primary">
                      {cat.name}
                    </h3>
                    <Badge variant="secondary">
                      {cat.clubCount} {cat.clubCount === 1 ? "club" : "clubs"}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {cat.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Register Club CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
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
