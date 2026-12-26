"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LogOut,
  Search,
  RefreshCw,
  Clock,
  CheckCircle2,
  XCircle,
  Layers,
  ExternalLink,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { BrandLogo } from "@/components/common/brand-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SubmissionsTable } from "@/components/admin/submissions-table";
import { ModerationDialog } from "@/components/admin/moderation-dialog";
import { ClubEditDialog } from "@/components/admin/club-edit-dialog";
import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

const TABS = [
  { key: "PENDING", label: "Pending Review", icon: Clock },
  { key: "APPROVED", label: "Approved", icon: CheckCircle2 },
  { key: "REJECTED", label: "Rejected", icon: XCircle },
  { key: "ALL", label: "All Clubs", icon: Layers },
];

function computeCounts(list) {
  let pending = 0;
  let approved = 0;
  let rejected = 0;
  for (const club of list) {
    if (club.status === "PENDING") pending += 1;
    else if (club.status === "APPROVED") approved += 1;
    else if (club.status === "REJECTED") rejected += 1;
  }
  return {
    PENDING: pending,
    APPROVED: approved,
    REJECTED: rejected,
    ALL: list.length,
  };
}

export function AdminDashboard({
  admin,
  initialClubs = [],
  categories = [],
  locations = [],
  facilities = [],
}) {
  const router = useRouter();
  const [clubs, setClubs] = useState(initialClubs);
  const [activeTab, setActiveTab] = useState("PENDING");
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [busyClubId, setBusyClubId] = useState("");
  const [signingOut, setSigningOut] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const [dialogState, setDialogState] = useState({
    club: null,
    mode: "preview",
  });
  const [editingClub, setEditingClub] = useState(null);

  const counts = useMemo(() => computeCounts(clubs), [clubs]);

  const filteredClubs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return clubs.filter((club) => {
      if (activeTab !== "ALL" && club.status !== activeTab) {
        return false;
      }
      if (!q) return true;
      return (
        club.name.toLowerCase().includes(q) ||
        club.shortDescription?.toLowerCase().includes(q) ||
        club.address?.toLowerCase().includes(q) ||
        club.location?.name?.toLowerCase().includes(q) ||
        club.submittedByName?.toLowerCase().includes(q) ||
        club.submittedByEmail?.toLowerCase().includes(q)
      );
    });
  }, [clubs, activeTab, searchQuery]);

  async function refreshClubs() {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/clubs", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          message: json?.error?.message || "Failed to refresh clubs.",
        });
        return;
      }
      setClubs(json.data || []);
    } catch {
      setFeedback({
        type: "error",
        message: "Network error while refreshing submissions.",
      });
    } finally {
      setRefreshing(false);
    }
  }

  async function handleModerationPatch(club, payload, successMessage) {
    setBusyClubId(club.id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/clubs/${club.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          message: json?.error?.message || "Unable to update club status.",
        });
        return;
      }

      const updated = json.data;
      setClubs((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
      setDialogState({ club: null, mode: "preview" });
      setFeedback({ type: "success", message: successMessage });
      router.refresh();
    } catch {
      setFeedback({
        type: "error",
        message: "Network error while saving moderation action.",
      });
    } finally {
      setBusyClubId("");
    }
  }

  function handleApprove(club) {
    handleModerationPatch(
      club,
      { status: "APPROVED" },
      `"${club.name}" has been approved and published to the public directory.`
    );
  }

  function handleReject(club, rejectionReason) {
    handleModerationPatch(
      club,
      { status: "REJECTED", rejectionReason },
      `"${club.name}" has been marked as rejected.`
    );
  }

  function handleToggleFeature(club) {
    const nextFeatured = !club.isFeatured;
    handleModerationPatch(
      club,
      { isFeatured: nextFeatured },
      nextFeatured
        ? `"${club.name}" is now featured on the home page.`
        : `"${club.name}" was removed from featured clubs.`
    );
  }

  async function handleDelete(club) {
    setBusyClubId(club.id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/clubs/${club.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          message: json?.error?.message || "Unable to delete club.",
        });
        return;
      }

      setClubs((prev) => prev.filter((item) => item.id !== club.id));
      setDialogState({ club: null, mode: "preview" });
      setFeedback({
        type: "success",
        message: `"${club.name}" and its uploaded assets were permanently deleted.`,
      });
      router.refresh();
    } catch {
      setFeedback({
        type: "error",
        message: "Network error while deleting club.",
      });
    } finally {
      setBusyClubId("");
    }
  }

  async function handleSignOut() {
    setSigningOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push("/admin/login");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-secondary text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <BrandLogo size="sm" className="ring-white/20" />
              <span className="font-extrabold tracking-tight">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <Badge className="hidden border-emerald-500/30 bg-emerald-500/15 text-emerald-300 sm:inline-flex">
              <ShieldCheck className="h-3 w-3" />
              Admin Moderation
            </Badge>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right text-xs md:block">
              <p className="font-semibold text-white">{admin.name}</p>
              <p className="text-slate-300">
                {admin.email} ({admin.role})
              </p>
            </div>

            <Link
              href="/clubs"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-700 px-3 text-xs font-semibold text-slate-200 transition-colors hover:bg-slate-800 hover:text-white"
            >
              Public Directory
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={signingOut}
              onClick={handleSignOut}
              className="border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>

            <ThemeToggle className="border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800 hover:text-white" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">
              Club Moderation Dashboard
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Review submitted sports clubs, verify Sialkot locations, edit details,
              and control what publishes to the directory.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={refreshClubs}
            disabled={refreshing}
          >
            <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} />
            Refresh
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "flex items-center justify-between rounded-2xl border bg-card p-5 text-left transition-all",
                  isSelected
                    ? "border-primary ring-2 ring-primary/20 shadow-sm"
                    : "border-border hover:border-primary/40"
                )}
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {tab.label}
                  </p>
                  <p className="mt-1.5 text-3xl font-extrabold text-secondary">
                    {counts[tab.key]}
                  </p>
                </div>
                <span
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-xl",
                    tab.key === "PENDING"
                      ? "bg-amber-50 text-amber-700"
                      : tab.key === "APPROVED"
                      ? "bg-accent text-primary"
                      : tab.key === "REJECTED"
                      ? "bg-rose-50 text-destructive"
                      : "bg-muted text-secondary"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Action Feedback Banner */}
        {feedback && (
          <div
            role="status"
            className={cn(
              "flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm",
              feedback.type === "error"
                ? "border-rose-200 bg-rose-50 text-rose-900"
                : "border-emerald-200 bg-accent text-accent-foreground"
            )}
          >
            <div className="flex items-center gap-2.5">
              {feedback.type === "error" ? (
                <AlertCircle className="h-4 w-4 shrink-0 text-destructive" />
              ) : (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
              )}
              <span className="font-medium">{feedback.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-xs font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Filter Tabs + Search */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm md:flex-row md:items-center">
          <div className="flex flex-wrap gap-1.5">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm",
                  activeTab === tab.key
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted/70 text-slate-600 hover:bg-muted hover:text-secondary"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px]",
                    activeTab === tab.key
                      ? "bg-white/20 text-white"
                      : "bg-white text-secondary"
                  )}
                >
                  {counts[tab.key]}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search club, area, or submitter..."
              aria-label="Search admin submissions"
              className="h-10 w-full rounded-lg border border-border bg-background pl-10 pr-3 text-sm text-foreground placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/25"
            />
          </div>
        </div>

        {/* Submissions Table */}
        <SubmissionsTable
          clubs={filteredClubs}
          busyClubId={busyClubId}
          onPreview={(club) => setDialogState({ club, mode: "preview" })}
          onApprove={handleApprove}
          onRejectPrompt={(club) => setDialogState({ club, mode: "reject" })}
          onToggleFeature={handleToggleFeature}
          onEdit={(club) => setEditingClub(club)}
          onDeletePrompt={(club) => setDialogState({ club, mode: "delete" })}
        />
      </main>

      {/* Preview / Reject / Delete Modal */}
      {dialogState.club && (
        <ModerationDialog
          key={dialogState.club.id}
          club={dialogState.club}
          mode={dialogState.mode}
          busy={Boolean(busyClubId && dialogState.club?.id === busyClubId)}
          onClose={() => setDialogState({ club: null, mode: "preview" })}
          onApprove={handleApprove}
          onReject={handleReject}
          onDelete={handleDelete}
          onSwitchMode={(nextMode) =>
            setDialogState((prev) => ({ ...prev, mode: nextMode }))
          }
          onSwitchToEdit={(club) => {
            setDialogState({ club: null, mode: "preview" });
            setEditingClub(club);
          }}
        />
      )}

      {/* Inline Edit Modal */}
      {editingClub && (
        <ClubEditDialog
          key={editingClub.id}
          club={editingClub}
          categories={categories}
          locations={locations}
          facilities={facilities}
          onClose={() => setEditingClub(null)}
          onSaved={(updatedClub) => {
            setClubs((prev) =>
              prev.map((item) =>
                item.id === updatedClub.id ? updatedClub : item
              )
            );
            setEditingClub(null);
            setFeedback({
              type: "success",
              message: `Saved changes for "${updatedClub.name}".`,
            });
            router.refresh();
          }}
        />
      )}
    </div>
  );
}
