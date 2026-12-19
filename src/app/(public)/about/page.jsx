import Link from "next/link";
import { ShieldCheck, Search, PlusCircle, MapPin, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Card, CardContent } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "About Sialkot Sports Club Directory",
  description:
    "Learn how Sialkot Sports Hub connects local players and families with verified sports clubs and academies.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Sialkot Sports Club Directory",
    description:
      "Learn how Sialkot Sports Hub connects local players and families with verified sports clubs and academies.",
    url: "/about",
  },
};

const HIGHLIGHTS = [
  {
    icon: Search,
    title: "Built for Local Discovery",
    description:
      "Quickly filter clubs and academies by sport, Sialkot area (such as Cantt, Model Town, Paris Road, or Defence Road), and available facilities.",
  },
  {
    icon: ShieldCheck,
    title: "Admin-Moderated Listings",
    description:
      "Every club registration goes through admin review before appearing in the public directory, helping keep contact details and locations accurate.",
  },
  {
    icon: MapPin,
    title: "Direct Club Contact",
    description:
      "Connect directly with club managers via phone call, WhatsApp chat, or Google Maps directions with zero middlemen.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "About" }]} />

      <div className="space-y-4">
        <h1 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
          About Sialkot Sports Club Directory
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Sialkot is world-renowned for manufacturing sporting goods, yet finding
          accurate information about local sports grounds, indoor courts, and
          coaching academies around the city can still rely on word of mouth.
          Sialkot Sports Hub brings all local clubs together in one clean,
          searchable directory.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title} className="border-border">
              <CardContent className="p-6 space-y-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="text-lg font-bold text-secondary">{item.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-12 rounded-2xl border border-border bg-card p-8 shadow-sm">
        <h2 className="text-xl font-bold text-secondary">
          How Club Submissions &amp; Verification Work
        </h2>
        <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 sm:text-base">
          <li>
            Club owners or managers submit their club profile through our{" "}
            <Link href="/submit" className="font-semibold text-primary hover:underline">
              Club Registration Form
            </Link>
            .
          </li>
          <li>
            New submissions enter a <strong>Pending Review</strong> queue rather
            than publishing immediately.
          </li>
          <li>
            An administrator reviews the details, verifies the Sialkot location and
            contact information, and approves the listing to go live.
          </li>
        </ol>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/clubs"
            className={cn(buttonVariants({ variant: "default" }))}
          >
            Explore Clubs
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/submit"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            <PlusCircle className="h-4 w-4" />
            Register Your Club
          </Link>
        </div>
      </div>
    </div>
  );
}
