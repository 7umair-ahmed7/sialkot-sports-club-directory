import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { CategoryGrid } from "@/components/categories/category-grid";
import { EmptyState } from "@/components/common/empty-state";
import { buttonVariants } from "@/components/ui/button";
import { getSportsCategories } from "@/lib/queries/reference";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Browse Sports Categories",
  description:
    "Explore sports categories available across Sialkot, including Cricket, Football, Badminton, Tennis, Hockey, Swimming, and Fitness.",
  alternates: { canonical: "/sports" },
  openGraph: {
    title: "Browse Sports Categories in Sialkot",
    description:
      "Explore sports categories available across Sialkot, including Cricket, Football, Badminton, Tennis, Hockey, Swimming, and Fitness.",
    url: "/sports",
  },
};

export default async function SportsPage() {
  const categories = await getSportsCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Sports" }]} />

      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
            Sports Categories in Sialkot
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Select a sport below to explore approved academies, courts, grounds,
            and training centers across Sialkot.
          </p>
        </div>

        <Link
          href="/clubs"
          className={cn(buttonVariants({ variant: "outline" }), "shrink-0")}
        >
          Explore All Clubs
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {categories.length > 0 ? (
        <CategoryGrid categories={categories} />
      ) : (
        <EmptyState
          title="No sports categories loaded yet"
          description="Connect your Supabase database and run the seed script to populate Sialkot sports categories."
          actionHref="/clubs"
          actionLabel="Go to Clubs Directory"
        />
      )}
    </div>
  );
}
