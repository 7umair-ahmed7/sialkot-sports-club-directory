"use client";

import Image from "next/image";
import {
  Eye,
  CheckCircle2,
  XCircle,
  Pencil,
  Trash2,
  Star,
  MapPin,
  Trophy,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/admin/status-badge";
import { cn } from "@/lib/utils";

function formatShortDate(dateValue) {
  if (!dateValue) return "—";
  try {
    return new Intl.DateTimeFormat("en-PK", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(dateValue));
  } catch {
    return "—";
  }
}

export function SubmissionsTable({
  clubs = [],
  busyClubId = "",
  onPreview,
  onApprove,
  onRejectPrompt,
  onToggleFeature,
  onEdit,
  onDeletePrompt,
}) {
  if (clubs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
        <p className="text-base font-bold text-secondary">
          No club submissions in this view
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Try switching tabs or clearing your search filter.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3.5">Club</th>
                <th className="px-4 py-3.5">Area &amp; Sports</th>
                <th className="px-4 py-3.5">Submitted By</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {clubs.map((club) => {
                const isBusy = busyClubId === club.id;
                const coverUrl = club.coverImage?.url;
                return (
                  <tr
                    key={club.id}
                    className="transition-colors hover:bg-muted/25"
                  >
                    <td className="px-5 py-4 align-top">
                      <div className="flex items-start gap-3">
                        <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-border bg-slate-100">
                          {coverUrl ? (
                            <Image
                              src={coverUrl}
                              alt={club.name}
                              fill
                              unoptimized
                              sizes="64px"
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-slate-800 text-white/70">
                              <Trophy className="h-5 w-5" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 max-w-xs space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onPreview(club)}
                              className="truncate text-left font-bold text-secondary hover:text-primary"
                            >
                              {club.name}
                            </button>
                            {club.isDemo && (
                              <Badge variant="warning" className="text-[10px]">
                                Demo
                              </Badge>
                            )}
                            {club.isFeatured && (
                              <Badge className="border-0 bg-emerald-600 text-[10px] text-white">
                                Featured
                              </Badge>
                            )}
                          </div>
                          <p className="line-clamp-1 text-xs text-muted-foreground">
                            {club.shortDescription}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            Added {formatShortDate(club.createdAt)}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 align-top">
                      <div className="space-y-1.5">
                        <p className="inline-flex items-center gap-1 text-xs font-semibold text-secondary">
                          <MapPin className="h-3.5 w-3.5 text-primary" />
                          {club.location?.name || "Sialkot"}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {club.sports?.slice(0, 2).map((s) => (
                            <Badge key={s.id} variant="secondary" className="text-[11px]">
                              {s.name}
                            </Badge>
                          ))}
                          {club.sports?.length > 2 && (
                            <Badge variant="outline" className="text-[11px]">
                              +{club.sports.length - 2}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 align-top text-xs">
                      {club.submittedByName ? (
                        <div className="space-y-0.5">
                          <p className="font-semibold text-secondary">
                            {club.submittedByName}
                          </p>
                          <p className="text-muted-foreground">
                            {club.submittedByEmail}
                          </p>
                          <p className="text-muted-foreground">
                            {club.submittedByPhone}
                          </p>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">Seed / Admin</span>
                      )}
                    </td>

                    <td className="px-4 py-4 align-top">
                      <div className="space-y-1.5">
                        <StatusBadge status={club.status} />
                        {club.status === "REJECTED" && club.rejectionReason && (
                          <p className="max-w-[180px] line-clamp-2 text-[11px] text-rose-700">
                            {club.rejectionReason}
                          </p>
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-4 align-top text-right">
                      <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={isBusy}
                          onClick={() => onPreview(club)}
                          title="Preview submission"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Preview
                        </Button>

                        {club.status !== "APPROVED" && (
                          <Button
                            type="button"
                            size="sm"
                            disabled={isBusy}
                            onClick={() => onApprove(club)}
                            title="Approve club"
                          >
                            {isBusy ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            )}
                            Approve
                          </Button>
                        )}

                        {club.status !== "REJECTED" && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={isBusy}
                            onClick={() => onRejectPrompt(club)}
                            className="border-rose-200 text-rose-700 hover:bg-rose-50"
                            title="Reject club"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            Reject
                          </Button>
                        )}

                        {club.status === "APPROVED" && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={isBusy}
                            onClick={() => onToggleFeature(club)}
                            className={cn(
                              club.isFeatured &&
                                "border-emerald-200 bg-accent text-accent-foreground"
                            )}
                            title={
                              club.isFeatured
                                ? "Remove from featured"
                                : "Mark as featured"
                            }
                          >
                            <Star
                              className={cn(
                                "h-3.5 w-3.5",
                                club.isFeatured && "fill-current"
                              )}
                            />
                          </Button>
                        )}

                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={isBusy}
                          onClick={() => onEdit(club)}
                          title="Edit club details"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>

                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={isBusy}
                          onClick={() => onDeletePrompt(club)}
                          className="border-rose-200 text-destructive hover:bg-rose-50"
                          title="Delete club"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile & Tablet Cards */}
      <div className="grid gap-4 lg:hidden">
        {clubs.map((club) => {
          const isBusy = busyClubId === club.id;
          return (
            <div
              key={club.id}
              className="space-y-4 rounded-2xl border border-border bg-card p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <StatusBadge status={club.status} />
                    {club.isDemo && <Badge variant="warning">Demo</Badge>}
                    {club.isFeatured && (
                      <Badge className="border-0 bg-emerald-600 text-white">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-secondary">
                    {club.name}
                  </h3>
                  <p className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    {club.location?.name} • {formatShortDate(club.createdAt)}
                  </p>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-600">
                {club.shortDescription}
              </p>

              {club.status === "REJECTED" && club.rejectionReason && (
                <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-800">
                  <strong>Rejection reason:</strong> {club.rejectionReason}
                </p>
              )}

              <div className="flex flex-wrap gap-2 border-t border-border pt-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={isBusy}
                  onClick={() => onPreview(club)}
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview
                </Button>
                {club.status !== "APPROVED" && (
                  <Button
                    type="button"
                    size="sm"
                    disabled={isBusy}
                    onClick={() => onApprove(club)}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Approve
                  </Button>
                )}
                {club.status !== "REJECTED" && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={isBusy}
                    onClick={() => onRejectPrompt(club)}
                    className="border-rose-200 text-rose-700"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    Reject
                  </Button>
                )}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={isBusy}
                  onClick={() => onEdit(club)}
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={isBusy}
                  onClick={() => onDeletePrompt(club)}
                  className="border-rose-200 text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
