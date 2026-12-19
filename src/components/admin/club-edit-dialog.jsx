"use client";

import { useEffect, useState } from "react";
import { X, Save, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

function buildInitialForm(club) {
  return {
    name: club?.name || "",
    shortDescription: club?.shortDescription || "",
    description: club?.description || "",
    locationId: club?.locationId || "",
    address: club?.address || "",
    mapUrl: club?.mapUrl || "",
    phone: club?.phone || "",
    whatsapp: club?.whatsapp || "",
    email: club?.email || "",
    website: club?.website || "",
    facebook: club?.socialLinks?.facebook || "",
    instagram: club?.socialLinks?.instagram || "",
    sportCategoryIds: club?.sportCategoryIds || [],
    facilityIds: club?.facilityIds || [],
    status: club?.status || "PENDING",
    rejectionReason: club?.rejectionReason || "",
    isFeatured: Boolean(club?.isFeatured),
  };
}

export function ClubEditDialog({
  club,
  categories = [],
  locations = [],
  facilities = [],
  onClose,
  onSaved,
}) {
  const [form, setForm] = useState(() => buildInitialForm(club));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (!club) return;
    function onKeyDown(e) {
      if (e.key === "Escape" && !saving) onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [club, saving, onClose]);

  if (!club || !form) return null;

  function toggleItem(key, id) {
    setForm((prev) => {
      const list = prev[key] || [];
      const exists = list.includes(id);
      return {
        ...prev,
        [key]: exists ? list.filter((item) => item !== id) : [...list, id],
      };
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setFieldErrors({});

    try {
      const payload = {
        name: form.name,
        shortDescription: form.shortDescription,
        description: form.description,
        locationId: form.locationId,
        address: form.address,
        mapUrl: form.mapUrl,
        phone: form.phone,
        whatsapp: form.whatsapp,
        email: form.email,
        website: form.website,
        socialLinks: {
          facebook: form.facebook,
          instagram: form.instagram,
        },
        sportCategoryIds: form.sportCategoryIds,
        facilityIds: form.facilityIds,
        status: form.status,
        rejectionReason: form.status === "REJECTED" ? form.rejectionReason : "",
        isFeatured: form.status === "APPROVED" ? form.isFeatured : false,
      };

      const res = await fetch(`/api/admin/clubs/${club.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok) {
        setFieldErrors(json?.error?.fieldErrors || {});
        setError(json?.error?.message || "Failed to save club changes.");
        setSaving(false);
        return;
      }

      onSaved(json.data);
    } catch {
      setError("Network error while saving changes.");
    } finally {
      setSaving(false);
    }
  }

  const getErr = (key) => fieldErrors?.[key]?.[0] || "";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Edit ${club.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={() => !saving && onClose()}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div>
            <h2 className="text-lg font-extrabold text-secondary">
              Edit Club Listing
            </h2>
            <p className="text-xs text-muted-foreground">{club.name}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close edit dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-muted hover:text-secondary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-900"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="edit-status">Moderation Status</Label>
                <select
                  id="edit-status"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="mt-1.5 flex h-10 w-full rounded-lg border border-border bg-card px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                >
                  <option value="PENDING">Pending Review</option>
                  <option value="APPROVED">Approved</option>
                  <option value="REJECTED">Rejected</option>
                </select>
              </div>

              <div className="flex items-end pb-2">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-secondary">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    disabled={form.status !== "APPROVED"}
                    onChange={(e) =>
                      setForm({ ...form, isFeatured: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-border accent-primary"
                  />
                  Feature on Home Page (Approved only)
                </label>
              </div>
            </div>

            {form.status === "REJECTED" && (
              <div>
                <Label htmlFor="edit-rejection">Rejection Reason</Label>
                <Input
                  id="edit-rejection"
                  value={form.rejectionReason}
                  onChange={(e) =>
                    setForm({ ...form, rejectionReason: e.target.value })
                  }
                  placeholder="Reason shown to moderation team..."
                  className="mt-1.5"
                />
              </div>
            )}

            <div>
              <Label htmlFor="edit-name" required>
                Club Name
              </Label>
              <Input
                id="edit-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1.5"
              />
              {getErr("name") && (
                <p className="mt-1 text-xs text-destructive">{getErr("name")}</p>
              )}
            </div>

            <div>
              <Label htmlFor="edit-short" required>
                Short Summary
              </Label>
              <Input
                id="edit-short"
                maxLength={200}
                value={form.shortDescription}
                onChange={(e) =>
                  setForm({ ...form, shortDescription: e.target.value })
                }
                className="mt-1.5"
              />
              {getErr("shortDescription") && (
                <p className="mt-1 text-xs text-destructive">
                  {getErr("shortDescription")}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="edit-desc" required>
                Full Description
              </Label>
              <Textarea
                id="edit-desc"
                rows={4}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="mt-1.5"
              />
              {getErr("description") && (
                <p className="mt-1 text-xs text-destructive">
                  {getErr("description")}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="edit-location" required>
                  Sialkot Area
                </Label>
                <select
                  id="edit-location"
                  value={form.locationId}
                  onChange={(e) =>
                    setForm({ ...form, locationId: e.target.value })
                  }
                  className="mt-1.5 flex h-10 w-full rounded-lg border border-border bg-card px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                >
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name}
                    </option>
                  ))}
                </select>
                {getErr("locationId") && (
                  <p className="mt-1 text-xs text-destructive">
                    {getErr("locationId")}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="edit-map">Google Maps URL</Label>
                <Input
                  id="edit-map"
                  value={form.mapUrl}
                  onChange={(e) => setForm({ ...form, mapUrl: e.target.value })}
                  className="mt-1.5"
                />
                {getErr("mapUrl") && (
                  <p className="mt-1 text-xs text-destructive">{getErr("mapUrl")}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="edit-address" required>
                Address
              </Label>
              <Input
                id="edit-address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="mt-1.5"
              />
              {getErr("address") && (
                <p className="mt-1 text-xs text-destructive">{getErr("address")}</p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="edit-phone" required>
                  Phone
                </Label>
                <Input
                  id="edit-phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-1.5"
                />
                {getErr("phone") && (
                  <p className="mt-1 text-xs text-destructive">{getErr("phone")}</p>
                )}
              </div>
              <div>
                <Label htmlFor="edit-whatsapp">WhatsApp</Label>
                <Input
                  id="edit-whatsapp"
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  className="mt-1.5"
                />
                {getErr("whatsapp") && (
                  <p className="mt-1 text-xs text-destructive">
                    {getErr("whatsapp")}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="edit-email">Email</Label>
                <Input
                  id="edit-email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1.5"
                />
                {getErr("email") && (
                  <p className="mt-1 text-xs text-destructive">{getErr("email")}</p>
                )}
              </div>
              <div>
                <Label htmlFor="edit-website">Website</Label>
                <Input
                  id="edit-website"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  className="mt-1.5"
                />
                {getErr("website") && (
                  <p className="mt-1 text-xs text-destructive">
                    {getErr("website")}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="edit-facebook">Facebook URL</Label>
                <Input
                  id="edit-facebook"
                  value={form.facebook}
                  onChange={(e) => setForm({ ...form, facebook: e.target.value })}
                  className="mt-1.5"
                />
                {getErr("socialLinks.facebook") && (
                  <p className="mt-1 text-xs text-destructive">
                    {getErr("socialLinks.facebook")}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="edit-instagram">Instagram URL</Label>
                <Input
                  id="edit-instagram"
                  value={form.instagram}
                  onChange={(e) =>
                    setForm({ ...form, instagram: e.target.value })
                  }
                  className="mt-1.5"
                />
                {getErr("socialLinks.instagram") && (
                  <p className="mt-1 text-xs text-destructive">
                    {getErr("socialLinks.instagram")}
                  </p>
                )}
              </div>
            </div>

            <div>
              <Label required>Sports Offered</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const active = form.sportCategoryIds.includes(cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleItem("sportCategoryIds", cat.id)}
                      className={cn(
                        "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-secondary hover:bg-muted"
                      )}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>
              {getErr("sportCategoryIds") && (
                <p className="mt-1 text-xs text-destructive">
                  {getErr("sportCategoryIds")}
                </p>
              )}
            </div>

            {facilities.length > 0 && (
              <div>
                <Label>Facilities</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {facilities.map((fac) => {
                    const active = form.facilityIds.includes(fac.id);
                    return (
                      <button
                        key={fac.id}
                        type="button"
                        onClick={() => toggleItem("facilityIds", fac.id)}
                        className={cn(
                          "rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                          active
                            ? "border-emerald-600 bg-accent text-accent-foreground"
                            : "border-border bg-background text-slate-700 hover:bg-muted"
                        )}
                      >
                        {fac.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-border bg-muted/30 px-6 py-4">
            <Button
              type="button"
              variant="ghost"
              disabled={saving}
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving Changes...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
