import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { SITE_CONFIG } from "@/lib/constants";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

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
