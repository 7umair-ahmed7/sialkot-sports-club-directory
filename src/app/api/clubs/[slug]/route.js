import { apiError, apiSuccess } from "@/lib/api-response";
import { getApprovedClubBySlug } from "@/lib/queries/clubs";

/**
 * GET /api/clubs/[slug]
 * Fetch full public profile for an APPROVED club by slug.
 */
export async function GET(_request, context) {
  try {
    const { slug } = await context.params;
    const club = await getApprovedClubBySlug(slug);

    if (!club) {
      return apiError({
        code: "NOT_FOUND",
        message: "Sports club not found.",
        status: 404,
      });
    }

    return apiSuccess(club);
  } catch (error) {
    console.error("GET /api/clubs/[slug] failed:", error);
    return apiError({
      code: "INTERNAL_ERROR",
      message: "Unable to load club profile.",
      status: 500,
    });
  }
}
