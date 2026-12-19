import Link from "next/link";
import Image from "next/image";
import { MapPin, Star, ArrowUpRight, Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function ClubCard({ club }) {
  const coverUrl = club.coverImage?.url;
  const coverAlt = club.coverImage?.altText || `${club.name} cover image`;

  return (
    <Link href={`/clubs/${club.slug}`} className="group block h-full">
      <Card className="flex h-full flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
          {coverUrl ? (
            <Image
              src={coverUrl}
              alt={coverAlt}
              fill
              referrerPolicy="no-referrer"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-emerald-900 text-white/80">
              <Trophy className="h-10 w-10" />
            </div>
          )}

          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {club.isFeatured && (
              <Badge className="border-0 bg-emerald-600 text-white shadow-sm">
                <Star className="h-3 w-3 fill-current" />
                Featured
              </Badge>
            )}
            {club.isDemo && (
              <Badge variant="warning" className="shadow-sm">
                Demo Listing
              </Badge>
            )}
          </div>
        </div>

        <CardContent className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-primary">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>{club.location?.name || "Sialkot"}</span>
            </div>

            <h3 className="mt-1.5 text-lg font-bold leading-snug text-secondary transition-colors group-hover:text-primary line-clamp-1">
              {club.name}
            </h3>

            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground line-clamp-2">
              {club.shortDescription}
            </p>
          </div>

          <div className="mt-4 space-y-3 pt-2">
            {club.sports?.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {club.sports.slice(0, 3).map((sport) => (
                  <Badge key={sport.id || sport.slug} variant="secondary">
                    {sport.name}
                  </Badge>
                ))}
                {club.sports.length > 3 && (
                  <Badge variant="outline">+{club.sports.length - 3}</Badge>
                )}
              </div>
            )}

            <div className="flex items-center justify-between border-t border-border pt-3 text-xs font-semibold text-secondary">
              <span className="text-muted-foreground font-normal truncate pr-2">
                {club.facilities?.length > 0
                  ? `${club.facilities.length} facilities listed`
                  : club.address}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 text-primary">
                View Profile
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
