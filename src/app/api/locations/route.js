import { apiError, apiSuccess } from "@/lib/api-response";
import { getLocations } from "@/lib/queries/reference";

/**
 * GET /api/locations
 * List curated Sialkot areas with approved club counts.
 */
export async function GET() {
  try {
    const locations = await getLocations();
    return apiSuccess(locations);
  } catch (error) {
    console.error("GET /api/locations failed:", error);
    return apiError({
      code: "INTERNAL_ERROR",
      message: "Unable to load Sialkot areas.",
      status: 500,
    });
  }
}
