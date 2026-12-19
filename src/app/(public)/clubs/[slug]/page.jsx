import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Star, Info } from "lucide-react";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { ClubGallery } from "@/components/clubs/club-gallery";
import { FacilityList } from "@/components/clubs/facility-list";
import { OpeningHoursTable } from "@/components/clubs/opening-hours-table";
import { ContactPanel } from "@/components/clubs/contact-panel";
import { RelatedClubs } from "@/components/clubs/related-clubs";
import { getApprovedClubBySlug, getRelatedClubs } from "@/lib/queries/clubs";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const club = await getApprovedClubBySlug(slug);

  if (!club) {
    return { title: "Club Not Found" };
  }

  return {
    title: `${club.name} — ${club.location?.name || "Sialkot"}`,
    description: club.shortDescription,
    alternates: {
      canonical: `/clubs/${club.slug}`,
    },
    openGraph: {
      type: "website",
      title: club.name,
      description: club.shortDescription,
      url: `/clubs/${club.slug}`,
      images: club.coverImage?.url ? [{ url: club.coverImage.url }] : undefined,
    },
    twitter: {
      card: club.coverImage?.url ? "summary_large_image" : "summary",
      title: club.name,
      description: club.shortDescription,
      images: club.coverImage?.url ? [club.coverImage.url] : undefined,
    },
  };
}

export default async function ClubProfilePage({ params }) {
  const { slug } = await params;
  const club = await getApprovedClubBySlug(slug);

  if (!club) {
    notFound();
  }

  const relatedClubs = await getRelatedClubs({
    clubId: club.id,
    locationId: club.location?.id,
    sportIds: club.sports.map((s) => s.id),
    limit: 3,
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: club.name,
    description: club.shortDescription,
    telephone: club.phone && /\d{7}/.test(club.phone) ? club.phone : undefined,
    email: club.email || undefined,
    url: club.website || undefined,
    image: club.coverImage?.url || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: club.address,
      addressLocality: club.location?.name || "Sialkot",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumbs
        items={[
          { label: "Clubs", href: "/clubs" },
          { label: club.name },
        ]}
      />

      {club.isDemo && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div>
            <p className="font-semibold">Demo Placeholder Listing</p>
            <p className="text-amber-800">
              This profile is sample seed data illustrating how verified Sialkot
              clubs appear in the directory. Contact details shown here are for
              demonstration only.
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-10 lg:grid-cols-3">
        {/* Main Profile Content */}
        <div className="space-y-8 lg:col-span-2">
          <ClubGallery images={club.images} clubName={club.name} />

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {club.isFeatured && (
                <Badge className="border-0 bg-emerald-600 text-white">
                  <Star className="h-3 w-3 fill-current" />
                  Featured Club
                </Badge>
              )}
              <Link
                href={`/clubs?location=${club.location?.slug || ""}`}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-0.5 text-xs font-medium text-secondary hover:border-primary/40 hover:text-primary"
              >
                <MapPin className="h-3 w-3 text-primary" />
                {club.location?.name || "Sialkot"}
              </Link>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
              {club.name}
            </h1>

            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              {club.shortDescription}
            </p>

            {club.sports?.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {club.sports.map((sport) => (
                  <Link key={sport.id} href={`/sports/${sport.slug}`}>
                    <Badge
                      variant="default"
                      className="px-3 py-1 text-xs transition-colors hover:bg-emerald-100"
                    >
                      {sport.name}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <section className="space-y-3 border-t border-border pt-8">
            <h2 className="text-xl font-bold text-secondary">About This Club</h2>
            <div className="whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-base">
              {club.description}
            </div>
          </section>

          {club.facilities?.length > 0 && (
            <section className="space-y-4 border-t border-border pt-8">
              <h2 className="text-xl font-bold text-secondary">
                Facilities &amp; Amenities
              </h2>
              <FacilityList facilities={club.facilities} />
            </section>
          )}
        </div>

        {/* Sticky Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <ContactPanel club={club} />
          <OpeningHoursTable openingHours={club.openingHours} />
        </aside>
      </div>

      <RelatedClubs clubs={relatedClubs} />
    </div>
  );
}
