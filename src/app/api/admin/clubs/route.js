import { apiError, apiSuccess } from "@/lib/api-response";
import { getAdminAuthStatus } from "@/lib/auth";
import { getAdminClubs } from "@/lib/queries/admin";

/**
 * GET /api/admin/clubs
 * List clubs across PENDING, APPROVED, and REJECTED tabs for authorized admins.
 */
export async function GET(request) {
  try {
    const { user, admin } = await getAdminAuthStatus();
    if (!user) {
      return apiError({
        code: "UNAUTHORIZED",
        message: "Authentication required.",
        status: 401,
      });
    }
    if (!admin) {
      return apiError({
        code: "FORBIDDEN",
        message: "Your account does not have administrator privileges.",
        status: 403,
      });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") || "";
    const q = searchParams.get("q") || "";

    const result = await getAdminClubs({ status, q });
    return apiSuccess(result.clubs, { meta: { counts: result.counts } });
  } catch (error) {
    console.error("GET /api/admin/clubs failed:", error);
    return apiError({
      code: "INTERNAL_ERROR",
      message: "Unable to load admin club listings.",
      status: 500,
    });
  }
}
