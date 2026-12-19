import { ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { ClubRegistrationForm } from "@/components/forms/club-registration-form";
import {
  getFacilities,
  getLocations,
  getSportsCategories,
} from "@/lib/queries/reference";
import {
  isDatabaseConfigured,
  isSupabaseStorageConfigured,
} from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Register a Sports Club",
  description:
    "Submit your sports club, ground, court, or coaching academy in Sialkot for admin review and inclusion in the public directory.",
  alternates: { canonical: "/submit" },
  openGraph: {
    title: "Register a Sports Club in Sialkot",
    description:
      "Submit your sports club, ground, court, or coaching academy in Sialkot for admin review and inclusion in the public directory.",
    url: "/submit",
  },
};

export default async function SubmitClubPage() {
  const dbConfigured = isDatabaseConfigured();
  const storageConfigured = isSupabaseStorageConfigured();

  const [categories, locations, facilities] = await Promise.all([
    getSportsCategories(),
    getLocations(),
    getFacilities(),
  ]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Submit a Club" }]} />

      <div className="mb-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          <ShieldCheck className="h-3.5 w-3.5" />
          Admin-Reviewed Directory
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
          Register Your Sports Club in Sialkot
        </h1>

        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Fill out the details below to list your club, court, or academy. All
          new submissions are reviewed by an administrator before going live.
        </p>
      </div>

      <ClubRegistrationForm
        categories={categories}
        locations={locations}
        facilities={facilities}
        dbConfigured={dbConfigured}
        storageConfigured={storageConfigured}
      />
    </div>
  );
}
