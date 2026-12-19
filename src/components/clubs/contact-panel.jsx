import {
  Phone,
  MessageCircle,
  Mail,
  Globe,
  MapPin,
  ExternalLink,
  Navigation,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn, getTelUrl, getWhatsAppUrl } from "@/lib/utils";

export function ContactPanel({ club }) {
  const phoneDigits = String(club.phone || "").replace(/\D/g, "");
  const isMobilePhone =
    /^03\d{9}$/.test(phoneDigits) || /^923\d{9}$/.test(phoneDigits);
  const whatsappUrl = getWhatsAppUrl(
    club.whatsapp || (isMobilePhone ? club.phone : null),
    club.name
  );
  const telUrl = getTelUrl(club.phone);
  const directionsUrl =
    club.mapUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${club.name}, ${club.address}, Sialkot, Pakistan`
    )}`;

  const socialLinks = club.socialLinks || {};

  return (
    <Card className="border-border shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-bold text-secondary">
          Contact &amp; Location
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2.5">
          {telUrl ? (
            <a
              href={telUrl}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "w-full justify-center"
              )}
            >
              <Phone className="h-4 w-4" />
              Call {club.phone}
            </a>
          ) : (
            <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3.5 py-2.5 text-xs text-muted-foreground">
              <Phone className="h-4 w-4 shrink-0" />
              <span>Direct public phone number not verified</span>
            </div>
          )}

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full justify-center border-emerald-200 bg-emerald-50/70 text-emerald-800 hover:bg-emerald-100"
              )}
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          )}
        </div>

        <div className="space-y-3 border-t border-border pt-4 text-sm">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div>
              <p className="font-semibold text-secondary">
                {club.location?.name || "Sialkot"}
              </p>
              <p className="text-muted-foreground">{club.address}</p>
            </div>
          </div>

          {club.email && (
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-primary" />
              <a
                href={`mailto:${club.email}`}
                className="truncate text-muted-foreground hover:text-primary hover:underline"
              >
                {club.email}
              </a>
            </div>
          )}

          {club.website && (
            <div className="flex items-center gap-2.5">
              <Globe className="h-4 w-4 shrink-0 text-primary" />
              <a
                href={club.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 truncate text-muted-foreground hover:text-primary hover:underline"
              >
                <span>Visit Website</span>
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
            </div>
          )}
        </div>

        {(socialLinks.facebook || socialLinks.instagram) && (
          <div className="flex flex-wrap gap-2 border-t border-border pt-4">
            {socialLinks.facebook && (
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-secondary hover:bg-muted"
              >
                Facebook
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {socialLinks.instagram && (
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-secondary hover:bg-muted"
              >
                Instagram
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        )}

        <div className="border-t border-border pt-4">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "secondary" }),
              "w-full justify-center"
            )}
          >
            <Navigation className="h-4 w-4" />
            Get Directions on Google Maps
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
