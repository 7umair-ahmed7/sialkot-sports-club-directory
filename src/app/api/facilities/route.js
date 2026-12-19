import { apiError, apiSuccess } from "@/lib/api-response";
import { getFacilities } from "@/lib/queries/reference";

/**
 * GET /api/facilities
 * List available club facilities.
 */
export async function GET() {
  try {
    const facilities = await getFacilities();
    return apiSuccess(facilities);
  } catch (error) {
    console.error("GET /api/facilities failed:", error);
    return apiError({
      code: "INTERNAL_ERROR",
      message: "Unable to load facilities.",
      status: 500,
    });
  }
}
