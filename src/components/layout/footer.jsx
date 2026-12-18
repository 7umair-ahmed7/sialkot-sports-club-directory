import Link from "next/link";
import { Trophy, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

const QUICK_SPORTS = [
  { label: "Cricket", slug: "cricket" },
  { label: "Football", slug: "football" },
  { label: "Badminton", slug: "badminton" },
  { label: "Tennis", slug: "tennis" },
  { label: "Hockey", slug: "hockey" },
];

const QUICK_AREAS = [
  { label: "Sialkot Cantt", slug: "sialkot-cantt" },
  { label: "Model Town", slug: "model-town" },
  { label: "Paris Road", slug: "paris-road" },
  { label: "Defence Road", slug: "defence-road" },
  { label: "Shahabpura", slug: "shahabpura" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-800 bg-secondary text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
                <Trophy className="h-5 w-5" />
              </span>
              <span className="text-base font-extrabold tracking-tight">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Connecting athletes, families, and sports enthusiasts with verified
              clubs and coaching academies across Sialkot.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              <span>Sialkot, Punjab, Pakistan</span>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Popular Sports</h3>
            <ul className="space-y-2 text-sm">
              {QUICK_SPORTS.map((sport) => (
                <li key={sport.slug}>
                  <Link
                    href={`/sports/${sport.slug}`}
                    className="transition-colors hover:text-emerald-400"
                  >
                    {sport.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Explore Areas</h3>
            <ul className="space-y-2 text-sm">
              {QUICK_AREAS.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/clubs?location=${area.slug}`}
                    className="transition-colors hover:text-emerald-400"
                  >
                    {area.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Directory</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/clubs" className="transition-colors hover:text-emerald-400">
                  All Sports Clubs
                </Link>
              </li>
              <li>
                <Link href="/sports" className="transition-colors hover:text-emerald-400">
                  Browse Categories
                </Link>
              </li>
              <li>
                <Link href="/submit" className="transition-colors hover:text-emerald-400">
                  Register a New Club
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-emerald-400">
                  About & Verification
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.fullTitle}. All rights reserved.
          </p>
          <p>All public club submissions are reviewed before publishing.</p>
        </div>
      </div>
    </footer>
  );
}
