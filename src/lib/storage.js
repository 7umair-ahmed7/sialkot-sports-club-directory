import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { SITE_CONFIG } from "@/lib/constants";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

/**
 * Check magic bytes of a buffer to verify it is a genuine JPG, PNG, or WebP file.
 * @param {Buffer} buffer
 * @param {string} mimeType
 * @returns {boolean}
 */
export function hasValidImageSignature(buffer, mimeType) {
  if (!buffer || buffer.length < 12) return false;

  if (mimeType === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }

  if (mimeType === "image/png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }

  if (mimeType === "image/webp") {
    return (
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }

  return false;
}

/**
 * Validate an image file before uploading to Supabase Storage.
 * @param {File} file
 */
export function validateImageFile(file) {
  if (!file) {
    return { valid: false, error: "No file provided." };
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return { valid: false, error: "Only JPG, PNG, and WebP images are allowed." };
  }
  const maxBytes = SITE_CONFIG.maxUploadSizeMb * 1024 * 1024;
  if (file.size > maxBytes) {
    return {
      valid: false,
      error: `Image must be smaller than ${SITE_CONFIG.maxUploadSizeMb} MB.`,
    };
  }
  return { valid: true };
}

/**
 * Upload a club image buffer to Supabase Storage and return its public URL.
 */
export async function uploadClubImage({ buffer, fileName, contentType }) {
  const supabase = createAdminSupabaseClient();
  const bucket = SITE_CONFIG.storageBucket;
  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase();
  const storagePath = `submissions/${Date.now()}-${safeName}`;

  const { error } = await supabase.storage
    .from(bucket)
    .upload(storagePath, buffer, {
      contentType,
      upsert: false,
    });

  if (error) {
    throw new Error(`Storage upload failed: ${error.message}`);
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(storagePath);
  return { url: data.publicUrl, path: storagePath };
}

/**
 * Delete a stored image by its public URL if it belongs to our Supabase bucket.
 */
export async function deleteClubImageByUrl(publicUrl) {
  try {
    const bucket = SITE_CONFIG.storageBucket;
    const marker = `/storage/v1/object/public/${bucket}/`;
    const idx = publicUrl.indexOf(marker);
    if (idx === -1) return;

    const storagePath = publicUrl.slice(idx + marker.length);
    const supabase = createAdminSupabaseClient();
    await supabase.storage.from(bucket).remove([storagePath]);
  } catch (error) {
    console.error("Failed to remove image from storage:", error.message);
  }
}
