import { apiError, apiSuccess } from "@/lib/api-response";
import { getApprovedClubs } from "@/lib/queries/clubs";
import { clubFilterSchema } from "@/lib/validators/club";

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
