import { apiError, apiSuccess } from "@/lib/api-response";
import { getSportsCategories } from "@/lib/queries/reference";

/**
 * GET /api/categories
 * List active sports categories with approved club counts.
 */
export async function GET() {
  try {
    const categories = await getSportsCategories();
    return apiSuccess(categories);
  } catch (error) {
    console.error("GET /api/categories failed:", error);
    return apiError({
      code: "INTERNAL_ERROR",
      message: "Unable to load sports categories.",
      status: 500,
    });
  }
}
