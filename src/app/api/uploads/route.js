import { apiError, apiSuccess } from "@/lib/api-response";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  hasValidImageSignature,
  uploadClubImage,
  validateImageFile,
} from "@/lib/storage";
import { isSupabaseStorageConfigured } from "@/lib/utils";

/**
 * POST /api/uploads
 * Validate and upload a single club photo to Supabase Storage.
 */
export async function POST(request) {
  try {
    if (!isSupabaseStorageConfigured()) {
      return apiError({
        code: "STORAGE_NOT_CONFIGURED",
        message:
          "Image storage is not configured yet. Add SUPABASE_SERVICE_ROLE_KEY in .env to enable photo uploads.",
        status: 503,
      });
    }

    const ip = getClientIp(request);
    const rate = checkRateLimit({
      key: `upload:${ip}`,
      limit: 24,
      windowMs: 15 * 60 * 1000,
    });

    if (!rate.allowed) {
      return apiError({
        code: "RATE_LIMITED",
        message: "Too many uploads. Please wait a few minutes before uploading again.",
        status: 429,
      });
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return apiError({
        code: "MISSING_FILE",
        message: "Please select an image file to upload.",
        status: 400,
      });
    }

    const validation = validateImageFile(file);
    if (!validation.valid) {
      return apiError({
        code: "INVALID_FILE",
        message: validation.error,
        status: 400,
      });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    if (!hasValidImageSignature(buffer, file.type)) {
      return apiError({
        code: "INVALID_IMAGE_CONTENT",
        message: "The uploaded file does not match a valid JPG, PNG, or WebP image.",
        status: 400,
      });
    }

    const uploaded = await uploadClubImage({
      buffer,
      fileName: file.name || "club-photo.jpg",
      contentType: file.type,
    });

    return apiSuccess(
      {
        url: uploaded.url,
        path: uploaded.path,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/uploads failed:", error);
    return apiError({
      code: "UPLOAD_FAILED",
      message: "Unable to upload image right now. Please try again.",
      status: 500,
    });
  }
}
