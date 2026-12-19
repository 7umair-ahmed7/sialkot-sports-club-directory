import { apiError, apiSuccess } from "@/lib/api-response";
import { SITE_CONFIG } from "@/lib/constants";
import { createPendingClubSubmission, getApprovedClubs } from "@/lib/queries/clubs";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { isDatabaseConfigured } from "@/lib/utils";
import { clubFilterSchema, clubSubmissionSchema } from "@/lib/validators/club";

/**
 * GET /api/clubs
 * List, search, and filter APPROVED clubs with pagination.
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const rawParams = {
      q: searchParams.get("q") || undefined,
      sport: searchParams.get("sport") || undefined,
      location: searchParams.get("location") || undefined,
      facility: searchParams.get("facility") || undefined,
      sort: searchParams.get("sort") || undefined,
      page: searchParams.get("page") || undefined,
      limit: searchParams.get("limit") || undefined,
    };

    const parsed = clubFilterSchema.safeParse(rawParams);
    if (!parsed.success) {
      return apiError({
        code: "INVALID_QUERY",
        message: "Invalid filter parameters.",
        status: 400,
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }

    const result = await getApprovedClubs(parsed.data);
    return apiSuccess(result.clubs, { meta: result.meta });
  } catch (error) {
    console.error("GET /api/clubs failed:", error);
    return apiError({
      code: "INTERNAL_ERROR",
      message: "Unable to load sports clubs.",
      status: 500,
    });
  }
}

/**
 * POST /api/clubs
 * Public club registration endpoint. Every submission is saved as PENDING
 * and requires admin approval before becoming visible on the directory.
 */
export async function POST(request) {
  try {
    if (!isDatabaseConfigured()) {
      return apiError({
        code: "DATABASE_NOT_CONFIGURED",
        message: "Database is not configured yet.",
        status: 503,
      });
    }

    const ip = getClientIp(request);
    const rate = checkRateLimit({
      key: `club-submit:${ip}`,
      limit: 5,
      windowMs: 15 * 60 * 1000,
    });

    if (!rate.allowed) {
      return apiError({
        code: "RATE_LIMITED",
        message: "Too many club submissions from your network. Please try again later.",
        status: 429,
      });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return apiError({
        code: "INVALID_JSON",
        message: "Request body must be valid JSON.",
        status: 400,
      });
    }

    if (body?.companyWebsite) {
      return apiError({
        code: "INVALID_SUBMISSION",
        message: "Unable to process submission.",
        status: 400,
      });
    }

    const parsed = clubSubmissionSchema.safeParse(body);
    if (!parsed.success) {
      return apiError({
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted fields and try again.",
        status: 400,
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }

    // Ensure submitted image URLs come from this project's Supabase Storage bucket when configured.
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (
      parsed.data.images?.length > 0 &&
      supabaseUrl &&
      !supabaseUrl.includes("YOUR_PROJECT_REF")
    ) {
      const expectedPrefix = `${supabaseUrl}/storage/v1/object/public/${SITE_CONFIG.storageBucket}/`;
      const hasExternalImage = parsed.data.images.some(
        (img) => !img.url.startsWith(expectedPrefix)
      );
      if (hasExternalImage) {
        return apiError({
          code: "INVALID_IMAGE_URL",
          message: "Please upload photos using the image uploader.",
          status: 400,
        });
      }
    }

    const created = await createPendingClubSubmission(parsed.data);

    return apiSuccess(
      {
        id: created.id,
        name: created.name,
        slug: created.slug,
        status: created.status,
        message:
          "Thank you! Your club has been submitted and is pending admin approval.",
      },
      { status: 201 }
    );
  } catch (error) {
    if (
      error.code === "INVALID_LOCATION" ||
      error.code === "INVALID_SPORTS" ||
      error.code === "INVALID_FACILITIES"
    ) {
      return apiError({
        code: error.code,
        message: error.message,
        status: 400,
      });
    }

    console.error("POST /api/clubs failed:", error);
    return apiError({
      code: "INTERNAL_ERROR",
      message: "Unable to save club submission right now. Please try again.",
      status: 500,
    });
  }
}
