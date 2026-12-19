"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  CheckCircle2,
  XCircle,
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Globe,
  UserCheck,
  Clock,
  Star,
  Pencil,
  Trash2,
  Loader2,
  ExternalLink,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { StatusBadge } from "@/components/admin/status-badge";
import { DAYS_OF_WEEK } from "@/lib/constants";

/**
 * Modal dialog supporting:
 * - mode="preview": Full club & private submitter inspection + quick moderation actions
 * - mode="reject": Rejection reason prompt before marking club REJECTED
 * - mode="delete": Permanent deletion confirmation
 */
export function ModerationDialog({
  club,
  mode = "preview",
  busy = false,
  onClose,
  onApprove,
  onReject,
  onDelete,
  onSwitchToEdit,
  onSwitchMode,
}) {
  const [rejectionReason, setRejectionReason] = useState(
    club?.rejectionReason || ""
  );

  useEffect(() => {
    if (!club) return;
    function onKeyDown(e) {
      if (e.key === "Escape" && !busy) {
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [club, busy, onClose]);

  if (!club) return null;

  const socialLinks = club.socialLinks || {};
  const openingHours = club.openingHours || {};
  const hasHours = Object.keys(openingHours).length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Moderate ${club.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={() => !busy && onClose()}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={club.status} />
              {club.isFeatured && (
                <Badge className="border-0 bg-emerald-600 text-white">
                  <Star className="h-3 w-3 fill-current" />
                  Featured
                </Badge>
              )}
              {club.isDemo && <Badge variant="warning">Demo Seed</Badge>}
            </div>
            <h2 className="text-xl font-extrabold text-secondary">{club.name}</h2>
            <p className="text-xs text-muted-foreground">
              Slug: <code className="rounded bg-muted px-1.5 py-0.5">{club.slug}</code>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-muted hover:text-secondary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {mode === "reject" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
                <p className="font-semibold">Reject Club Submission</p>
                <p className="mt-1 text-xs text-rose-800">
                  Rejecting <strong>{club.name}</strong> keeps it hidden from the
                  public directory. Add an internal/moderation reason below so your
                  team knows why it was declined.
                </p>
              </div>

              <div>
                <Label htmlFor="rejection-reason">
                  Rejection Reason (Recommended)
                </Label>
                <Textarea
                  id="rejection-reason"
                  rows={4}
                  maxLength={500}
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="e.g. Duplicate listing, incomplete Sialkot street address, or invalid contact number..."
                  className="mt-1.5"
                />
                <p className="mt-1 text-right text-xs text-muted-foreground">
                  {rejectionReason.length}/500
                </p>
              </div>
            </div>
          )}

          {mode === "delete" && (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                <div>
                  <p className="font-semibold">
                    Permanently Delete &ldquo;{club.name}&rdquo;?
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-rose-800">
                    This action cannot be undone. The club record, its sport and
                    facility links, and any uploaded Supabase Storage photos will
                    be permanently removed.
                  </p>
                </div>
              </div>
            </div>
          )}

          {mode === "preview" && (
            <div className="space-y-6">
              {/* Images */}
              {club.images?.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-3">
                  {club.images.map((img, idx) => (
                    <div
                      key={img.id || img.url}
                      className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-slate-100"
                    >
                      <Image
                        src={img.url}
                        alt={img.altText || `${club.name} photo ${idx + 1}`}
                        fill
                        unoptimized
                        sizes="240px"
                        className="object-cover"
                      />
                      {img.isCover && (
                        <span className="absolute left-2 top-2 rounded bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                          Cover
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {club.status === "REJECTED" && club.rejectionReason && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
                  <p className="text-xs font-bold uppercase tracking-wide text-rose-700">
                    Rejection Reason
                  </p>
                  <p className="mt-1">{club.rejectionReason}</p>
                </div>
              )}

              {/* Summary & Full Description */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-secondary">
                  {club.shortDescription}
                </p>
                <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
                  {club.description}
                </p>
              </div>

              {/* Sports & Facilities */}
              <div className="grid gap-4 rounded-xl border border-border bg-muted/40 p-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                    Sports Offered
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {club.sports?.map((s) => (
                      <Badge key={s.id} variant="default">
                        {s.name}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                    Facilities
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {club.facilities?.length > 0 ? (
                      club.facilities.map((f) => (
                        <Badge key={f.id} variant="secondary">
                          {f.name}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        None specified
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Location & Contact */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2.5 rounded-xl border border-border p-4 text-sm">
                  <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                    Location &amp; Public Contact
                  </p>
                  <p className="flex items-start gap-2 text-secondary">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>
                      <strong>{club.location?.name}</strong> — {club.address}
                    </span>
                  </p>
                  <p className="flex items-center gap-2 text-slate-700">
                    <Phone className="h-4 w-4 shrink-0 text-primary" />
                    {club.phone}
                  </p>
                  {club.whatsapp && (
                    <p className="flex items-center gap-2 text-slate-700">
                      <MessageCircle className="h-4 w-4 shrink-0 text-primary" />
                      WhatsApp: {club.whatsapp}
                    </p>
                  )}
                  {club.email && (
                    <p className="flex items-center gap-2 text-slate-700">
                      <Mail className="h-4 w-4 shrink-0 text-primary" />
                      {club.email}
                    </p>
                  )}
                  {club.website && (
                    <p className="flex items-center gap-2 text-slate-700">
                      <Globe className="h-4 w-4 shrink-0 text-primary" />
                      <a
                        href={club.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="truncate text-primary hover:underline"
                      >
                        {club.website}
                      </a>
                    </p>
                  )}
                  {club.mapUrl && (
                    <a
                      href={club.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                    >
                      Open Google Maps Link
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {(socialLinks.facebook || socialLinks.instagram) && (
                    <div className="flex flex-wrap gap-2 pt-1 text-xs">
                      {socialLinks.facebook && (
                        <a
                          href={socialLinks.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          Facebook
                        </a>
                      )}
                      {socialLinks.instagram && (
                        <a
                          href={socialLinks.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          Instagram
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* Submitter Info & Hours */}
                <div className="space-y-4">
                  <div className="space-y-1.5 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950">
                    <p className="flex items-center gap-1.5 font-bold uppercase tracking-wide text-amber-800">
                      <UserCheck className="h-3.5 w-3.5" />
                      Private Submitter Details
                    </p>
                    <p>
                      <strong>Name:</strong> {club.submittedByName || "—"}
                    </p>
                    <p>
                      <strong>Email:</strong> {club.submittedByEmail || "—"}
                    </p>
                    <p>
                      <strong>Phone:</strong> {club.submittedByPhone || "—"}
                    </p>
                  </div>

                  {hasHours && (
                    <div className="rounded-xl border border-border p-4 text-xs">
                      <p className="mb-2 flex items-center gap-1.5 font-bold uppercase tracking-wide text-muted-foreground">
                        <Clock className="h-3.5 w-3.5 text-primary" />
                        Opening Hours
                      </p>
                      <div className="space-y-1">
                        {DAYS_OF_WEEK.map((day) =>
                          openingHours[day] ? (
                            <div key={day} className="flex justify-between gap-2">
                              <span className="font-medium text-secondary">
                                {day}
                              </span>
                              <span className="text-muted-foreground">
                                {openingHours[day]}
                              </span>
                            </div>
                          ) : null
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {club.status === "APPROVED" && (
                <div className="text-xs">
                  <Link
                    href={`/clubs/${club.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    View Live Public Profile
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-muted/30 px-6 py-4">
          {mode === "preview" && (
            <>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={busy}
                  onClick={() => onSwitchToEdit(club)}
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit Details
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={busy}
                  onClick={() => onSwitchMode("delete")}
                  className="border-rose-200 text-destructive hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </Button>
              </div>

              <div className="flex flex-wrap gap-2">
                {club.status !== "REJECTED" && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={busy}
                    onClick={() => onSwitchMode("reject")}
                    className="border-rose-200 text-rose-700 hover:bg-rose-50"
                  >
                    <XCircle className="h-4 w-4" />
                    Reject
                  </Button>
                )}
                {club.status !== "APPROVED" && (
                  <Button
                    type="button"
                    size="sm"
                    disabled={busy}
                    onClick={() => onApprove(club)}
                  >
                    {busy ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4" />
                    )}
                    Approve &amp; Publish
                  </Button>
                )}
              </div>
            </>
          )}

          {mode === "reject" && (
            <>
              <Button
                type="button"
                variant="outline"
                disabled={busy}
                onClick={() => onSwitchMode("preview")}
              >
                Back to Preview
              </Button>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  disabled={busy}
                  onClick={onClose}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  disabled={busy}
                  onClick={() => onReject(club, rejectionReason)}
                >
                  {busy ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <XCircle className="h-4 w-4" />
                  )}
                  Confirm Rejection
                </Button>
              </div>
            </>
          )}

          {mode === "delete" && (
            <>
              <Button
                type="button"
                variant="outline"
                disabled={busy}
                onClick={() => onSwitchMode("preview")}
              >
                Back to Preview
              </Button>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  disabled={busy}
                  onClick={onClose}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  disabled={busy}
                  onClick={() => onDelete(club)}
                >
                  {busy ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Trash2 className="h-4 w-4" />
                  )}
                  Permanently Delete
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
