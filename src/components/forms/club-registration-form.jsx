"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Loader2,
  AlertCircle,
  ShieldCheck,
  Send,
  ArrowRight,
  PlusCircle,
} from "lucide-react";
import { clubSubmissionSchema } from "@/lib/validators/club";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { DynamicIcon } from "@/components/common/sport-icon";
import { HoursPicker } from "@/components/forms/hours-picker";
import { ImageUploader } from "@/components/forms/image-uploader";
import { cn } from "@/lib/utils";

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-xs font-medium text-destructive">
      {message}
    </p>
  );
}

export function ClubRegistrationForm({
  categories = [],
  locations = [],
  facilities = [],
  dbConfigured = true,
  storageConfigured = true,
}) {
  const [serverError, setServerError] = useState("");
  const [submittedClub, setSubmittedClub] = useState(null);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    getValues,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(clubSubmissionSchema),
    defaultValues: {
      name: "",
      shortDescription: "",
      description: "",
      address: "",
      locationId: "",
      mapUrl: "",
      phone: "",
      whatsapp: "",
      email: "",
      website: "",
      socialLinks: {
        facebook: "",
        instagram: "",
      },
      openingHours: {},
      sportCategoryIds: [],
      facilityIds: [],
      images: [],
      submittedByName: "",
      submittedByEmail: "",
      submittedByPhone: "",
      companyWebsite: "",
    },
  });

  const shortDescValue = useWatch({ control, name: "shortDescription" }) || "";
  const descriptionValue = useWatch({ control, name: "description" }) || "";
  const selectedSports = useWatch({ control, name: "sportCategoryIds" }) || [];
  const selectedFacilities = useWatch({ control, name: "facilityIds" }) || [];

  function toggleSelection(fieldName, id, currentList) {
    const exists = currentList.includes(id);
    const nextList = exists
      ? currentList.filter((item) => item !== id)
      : [...currentList, id];
    setValue(fieldName, nextList, { shouldValidate: true, shouldDirty: true });
  }

  async function onSubmit(formData) {
    setServerError("");

    try {
      const response = await fetch("/api/clubs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const payload = await response.json();

      if (!response.ok) {
        if (payload?.error?.fieldErrors) {
          Object.entries(payload.error.fieldErrors).forEach(([field, msgs]) => {
            if (Array.isArray(msgs) && msgs[0]) {
              setError(field, { type: "server", message: msgs[0] });
            }
          });
        }
        setServerError(
          payload?.error?.message ||
            "Could not submit your club. Please check the form and try again."
        );
        return;
      }

      setSubmittedClub(payload.data);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setServerError(
        "Network error while submitting your club. Please check your connection and try again."
      );
    }
  }

  if (submittedClub) {
    return (
      <Card className="border-emerald-200 bg-card shadow-sm">
        <CardContent className="flex flex-col items-center px-6 py-12 text-center sm:px-10">
          <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-primary">
            <CheckCircle2 className="h-9 w-9" />
          </span>

          <h2 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">
            Club Submitted for Review
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Thank you! <strong className="text-secondary">{submittedClub.name}</strong>{" "}
            has been received and placed in our <strong>Pending Review</strong> queue.
            Once an administrator verifies your Sialkot location and contact details,
            it will be published in the public directory.
          </p>

          <div className="mt-6 rounded-xl border border-border bg-muted/50 px-5 py-3 text-xs text-muted-foreground">
            Current Status:{" "}
            <span className="font-semibold text-amber-700">Pending Admin Approval</span>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/clubs"
              className={cn(buttonVariants({ variant: "default" }))}
            >
              Explore Directory
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                reset();
                setSubmittedClub(null);
              }}
            >
              <PlusCircle className="h-4 w-4" />
              Submit Another Club
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const missingReferenceData =
    !dbConfigured || categories.length === 0 || locations.length === 0;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      {/* Honeypot anti-spam field hidden from real visitors */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="companyWebsite">Leave this field blank</label>
        <input
          id="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("companyWebsite")}
        />
      </div>

      {missingReferenceData && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div>
            <p className="font-semibold">Database Seed Required Before Submitting</p>
            <p className="mt-0.5 text-amber-800">
              Sports categories and Sialkot areas are loaded from Supabase. Run{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">npm run db:push</code>{" "}
              and <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">npm run db:seed</code>{" "}
              to populate the dropdown options.
            </p>
          </div>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
          <div>
            <p className="font-semibold">Unable to Submit Club</p>
            <p className="mt-0.5">{serverError}</p>
          </div>
        </div>
      )}

      {/* Section 1: Club Basics */}
      <Card>
        <CardHeader>
          <CardTitle>1. Club Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div>
            <Label htmlFor="name" required>
              Club or Academy Name
            </Label>
            <Input
              id="name"
              placeholder="e.g. Sialkot Stallions Cricket Academy"
              className="mt-1.5"
              {...register("name")}
            />
            <FieldError message={errors.name?.message} />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <Label htmlFor="shortDescription" required>
                Short Summary
              </Label>
              <span className="text-xs text-muted-foreground">
                {shortDescValue.length}/200
              </span>
            </div>
            <Input
              id="shortDescription"
              placeholder="One-line overview shown on directory cards (e.g. Floodlit futsal & youth coaching in Cantt)"
              className="mt-1.5"
              maxLength={200}
              {...register("shortDescription")}
            />
            <FieldError message={errors.shortDescription?.message} />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <Label htmlFor="description" required>
                Full Description
              </Label>
              <span className="text-xs text-muted-foreground">
                {descriptionValue.length}/4000
              </span>
            </div>
            <Textarea
              id="description"
              rows={5}
              placeholder="Describe your training programs, grounds/courts, coaching staff, age groups, and membership details..."
              className="mt-1.5"
              maxLength={4000}
              {...register("description")}
            />
            <FieldError message={errors.description?.message} />
          </div>
        </CardContent>
      </Card>

      {/* Section 2: Sports & Facilities */}
      <Card>
        <CardHeader>
          <CardTitle>2. Sports Offered &amp; Facilities</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label required>Sports Available</Label>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Select all sports hosted at your club or academy.
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {categories.map((cat) => {
                const active = selectedSports.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      toggleSelection("sportCategoryIds", cat.id, selectedSports)
                    }
                    className={cn(
                      "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors",
                      active
                        ? "border-primary bg-primary text-primary-foreground shadow-sm"
                        : "border-border bg-background text-secondary hover:border-primary/40 hover:bg-muted"
                    )}
                  >
                    <DynamicIcon name={cat.icon} className="h-4 w-4" />
                    {cat.name}
                  </button>
                );
              })}
            </div>
            <FieldError message={errors.sportCategoryIds?.message} />
          </div>

          {facilities.length > 0 && (
            <div className="border-t border-border pt-5">
              <Label>Facilities &amp; Amenities</Label>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Optional — highlight what players can expect on-site.
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {facilities.map((fac) => {
                  const active = selectedFacilities.includes(fac.id);
                  return (
                    <button
                      key={fac.id}
                      type="button"
                      onClick={() =>
                        toggleSelection("facilityIds", fac.id, selectedFacilities)
                      }
                      className={cn(
                        "inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm",
                        active
                          ? "border-emerald-600 bg-accent text-accent-foreground"
                          : "border-border bg-background text-slate-700 hover:border-primary/40 hover:bg-muted"
                      )}
                    >
                      <DynamicIcon
                        name={fac.icon}
                        fallback="CheckCircle2"
                        className="h-3.5 w-3.5"
                      />
                      {fac.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Section 3: Location & Public Contact */}
      <Card>
        <CardHeader>
          <CardTitle>3. Sialkot Location &amp; Contact Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="locationId" required>
                Sialkot Area / Locality
              </Label>
              <select
                id="locationId"
                className="mt-1.5 flex h-10 w-full rounded-lg border border-border bg-card px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary"
                {...register("locationId")}
              >
                <option value="">Select area in Sialkot...</option>
                {locations.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name}
                  </option>
                ))}
              </select>
              <FieldError message={errors.locationId?.message} />
            </div>

            <div>
              <Label htmlFor="mapUrl">Google Maps Link (Optional)</Label>
              <Input
                id="mapUrl"
                type="url"
                placeholder="https://maps.google.com/?q=..."
                className="mt-1.5"
                {...register("mapUrl")}
              />
              <FieldError message={errors.mapUrl?.message} />
            </div>
          </div>

          <div>
            <Label htmlFor="address" required>
              Full Street Address
            </Label>
            <Input
              id="address"
              placeholder="e.g. Near Aziz Bhatti Shaheed Road, Sialkot Cantt"
              className="mt-1.5"
              {...register("address")}
            />
            <FieldError message={errors.address?.message} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="phone" required>
                Public Contact Phone
              </Label>
              <Input
                id="phone"
                placeholder="e.g. 0300-1234567"
                className="mt-1.5"
                {...register("phone")}
              />
              <FieldError message={errors.phone?.message} />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <Label htmlFor="whatsapp">WhatsApp Number (Optional)</Label>
                <button
                  type="button"
                  onClick={() =>
                    setValue("whatsapp", getValues("phone") || "", {
                      shouldValidate: true,
                    })
                  }
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Same as phone
                </button>
              </div>
              <Input
                id="whatsapp"
                placeholder="e.g. 0300-1234567"
                className="mt-1.5"
                {...register("whatsapp")}
              />
              <FieldError message={errors.whatsapp?.message} />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="email">Public Email (Optional)</Label>
              <Input
                id="email"
                type="email"
                placeholder="club@example.com"
                className="mt-1.5"
                {...register("email")}
              />
              <FieldError message={errors.email?.message} />
            </div>

            <div>
              <Label htmlFor="website">Website (Optional)</Label>
              <Input
                id="website"
                type="url"
                placeholder="https://yourclub.com"
                className="mt-1.5"
                {...register("website")}
              />
              <FieldError message={errors.website?.message} />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="facebook">Facebook Page URL (Optional)</Label>
              <Input
                id="facebook"
                type="url"
                placeholder="https://facebook.com/yourclub"
                className="mt-1.5"
                {...register("socialLinks.facebook")}
              />
              <FieldError message={errors.socialLinks?.facebook?.message} />
            </div>

            <div>
              <Label htmlFor="instagram">Instagram Profile URL (Optional)</Label>
              <Input
                id="instagram"
                type="url"
                placeholder="https://instagram.com/yourclub"
                className="mt-1.5"
                {...register("socialLinks.instagram")}
              />
              <FieldError message={errors.socialLinks?.instagram?.message} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section 4: Opening Hours */}
      <Card>
        <CardHeader>
          <CardTitle>4. Opening Hours</CardTitle>
        </CardHeader>
        <CardContent>
          <Controller
            control={control}
            name="openingHours"
            render={({ field }) => (
              <HoursPicker value={field.value} onChange={field.onChange} />
            )}
          />
        </CardContent>
      </Card>

      {/* Section 5: Club Photos */}
      <Card>
        <CardHeader>
          <CardTitle>5. Club Photos</CardTitle>
        </CardHeader>
        <CardContent>
          <Controller
            control={control}
            name="images"
            render={({ field }) => (
              <ImageUploader
                images={field.value}
                onChange={field.onChange}
                storageConfigured={storageConfigured}
              />
            )}
          />
          <FieldError message={errors.images?.message} />
        </CardContent>
      </Card>

      {/* Section 6: Submitter Details (Private for Admin Verification) */}
      <Card>
        <CardHeader>
          <CardTitle>6. Your Contact Details (Private for Verification)</CardTitle>
          <p className="text-xs text-muted-foreground">
            Used only by our admin team to verify this club submission. Never shown publicly.
          </p>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-3">
          <div>
            <Label htmlFor="submittedByName" required>
              Your Full Name
            </Label>
            <Input
              id="submittedByName"
              placeholder="e.g. Ali Raza"
              className="mt-1.5"
              {...register("submittedByName")}
            />
            <FieldError message={errors.submittedByName?.message} />
          </div>

          <div>
            <Label htmlFor="submittedByEmail" required>
              Your Email
            </Label>
            <Input
              id="submittedByEmail"
              type="email"
              placeholder="you@example.com"
              className="mt-1.5"
              {...register("submittedByEmail")}
            />
            <FieldError message={errors.submittedByEmail?.message} />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <Label htmlFor="submittedByPhone" required>
                Your Phone
              </Label>
              <button
                type="button"
                onClick={() =>
                  setValue("submittedByPhone", getValues("phone") || "", {
                    shouldValidate: true,
                  })
                }
                className="text-xs font-semibold text-primary hover:underline"
              >
                Use club phone
              </button>
            </div>
            <Input
              id="submittedByPhone"
              placeholder="0300-1234567"
              className="mt-1.5"
              {...register("submittedByPhone")}
            />
            <FieldError message={errors.submittedByPhone?.message} />
          </div>
        </CardContent>
      </Card>

      {/* Submit Bar */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-200 bg-accent/60 p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-2.5 text-xs text-slate-700 sm:text-sm">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <p>
            Submissions are saved as <strong>Pending Review</strong> and go live
            after admin approval.
          </p>
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting || missingReferenceData}
          className="w-full shrink-0 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting Club...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Club for Review
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
