"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { UploadCloud, X, Star, Loader2, AlertCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ACCEPTED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function ImageUploader({
  images = [],
  onChange,
  storageConfigured = true,
}) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingCount, setUploadingCount] = useState(0);
  const [uploadError, setUploadError] = useState("");

  const maxImages = SITE_CONFIG.maxClubImages;
  const maxMb = SITE_CONFIG.maxUploadSizeMb;

  async function processFiles(fileList) {
    setUploadError("");
    const incoming = Array.from(fileList || []);
    if (incoming.length === 0) return;

    const remainingSlots = maxImages - images.length;
    if (remainingSlots <= 0) {
      setUploadError(`You can upload up to ${maxImages} photos per club.`);
      return;
    }

    const batch = incoming.slice(0, remainingSlots);
    const maxBytes = maxMb * 1024 * 1024;
    const uploadedResults = [];

    setUploadingCount(batch.length);

    for (const file of batch) {
      if (!ACCEPTED_MIME_TYPES.includes(file.type)) {
        setUploadError("Only JPG, PNG, and WebP images are supported.");
        continue;
      }
      if (file.size > maxBytes) {
        setUploadError(`"${file.name}" exceeds the ${maxMb} MB file limit.`);
        continue;
      }

      try {
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/uploads", {
          method: "POST",
          body: formData,
        });

        const payload = await res.json();
        if (!res.ok) {
          setUploadError(
            payload?.error?.message || `Failed to upload ${file.name}.`
          );
          continue;
        }

        uploadedResults.push({
          url: payload.data.url,
          altText: file.name.replace(/\.[^.]+$/, ""),
          isCover: images.length === 0 && uploadedResults.length === 0,
        });
      } catch {
        setUploadError("Network error while uploading image. Please retry.");
      }
    }

    setUploadingCount(0);

    if (uploadedResults.length > 0) {
      onChange([...images, ...uploadedResults]);
    }
  }

  function handleRemove(index) {
    const updated = images.filter((_, idx) => idx !== index);
    if (updated.length > 0 && !updated.some((img) => img.isCover)) {
      updated[0] = { ...updated[0], isCover: true };
    }
    onChange(updated);
  }

  function handleSetCover(index) {
    onChange(
      images.map((img, idx) => ({
        ...img,
        isCover: idx === index,
      }))
    );
  }

  return (
    <div className="space-y-4">
      {!storageConfigured && (
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p>
            Supabase Storage is not configured in <code className="rounded bg-amber-100 px-1">.env</code> yet.
            You can still submit your club without photos, or add{" "}
            <code className="rounded bg-amber-100 px-1">SUPABASE_SERVICE_ROLE_KEY</code>{" "}
            and a public <code className="rounded bg-amber-100 px-1">{SITE_CONFIG.storageBucket}</code>{" "}
            bucket to enable uploads.
          </p>
        </div>
      )}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          if (storageConfigured) processFiles(e.dataTransfer.files);
        }}
        onClick={() => {
          if (storageConfigured && images.length < maxImages) {
            fileInputRef.current?.click();
          }
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors",
          isDragging
            ? "border-primary bg-accent/60"
            : "border-border bg-background hover:border-primary/50 hover:bg-muted/40",
          (!storageConfigured || images.length >= maxImages) &&
            "cursor-not-allowed opacity-60"
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED_MIME_TYPES.join(",")}
          multiple
          disabled={!storageConfigured || images.length >= maxImages}
          onChange={(e) => {
            processFiles(e.target.files);
            e.target.value = "";
          }}
          className="hidden"
        />

        {uploadingCount > 0 ? (
          <div className="flex flex-col items-center gap-2 text-primary">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p className="text-sm font-semibold">
              Uploading {uploadingCount} {uploadingCount === 1 ? "photo" : "photos"}...
            </p>
          </div>
        ) : (
          <>
            <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
              <UploadCloud className="h-5 w-5" />
            </span>
            <p className="text-sm font-semibold text-secondary">
              Click to upload or drag &amp; drop photos
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              JPG, PNG, or WebP up to {maxMb} MB each ({images.length}/{maxImages} uploaded)
            </p>
          </>
        )}
      </div>

      {uploadError && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-destructive">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {uploadError}
        </p>
      )}

      {images.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {images.map((img, idx) => (
            <div
              key={img.url}
              className="group relative overflow-hidden rounded-xl border border-border bg-card"
            >
              <div className="relative aspect-[16/10] w-full bg-slate-100">
                <Image
                  src={img.url}
                  alt={img.altText || `Uploaded club photo ${idx + 1}`}
                  fill
                  unoptimized
                  sizes="240px"
                  className="object-cover"
                />
              </div>

              <div className="flex items-center justify-between gap-2 p-2.5">
                <button
                  type="button"
                  onClick={() => handleSetCover(idx)}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold transition-colors",
                    img.isCover
                      ? "bg-emerald-600 text-white"
                      : "bg-muted text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
                  )}
                >
                  <Star className={cn("h-3 w-3", img.isCover && "fill-current")} />
                  {img.isCover ? "Cover Photo" : "Set as Cover"}
                </button>

                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  aria-label={`Remove photo ${idx + 1}`}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-rose-50 hover:text-destructive"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
