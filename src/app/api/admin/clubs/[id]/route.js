import { revalidatePath } from "next/cache";
import { apiError, apiSuccess } from "@/lib/api-response";
import { getAdminAuthStatus } from "@/lib/auth";
import { deleteAdminClub, updateAdminClub } from "@/lib/queries/admin";
import { clubAdminUpdateSchema } from "@/lib/validators/club";

function revalidatePublicClubPages(clubSlug, sportSlugs = []) {
  revalidatePath("/");
  revalidatePath("/clubs");
  revalidatePath("/sports");
  if (clubSlug) {
    revalidatePath(`/clubs/${clubSlug}`);
  }
  for (const sportSlug of sportSlugs) {
    if (sportSlug) {
      revalidatePath(`/sports/${sportSlug}`);
    }
  }
}

/**
 * PATCH /api/admin/clubs/[id]
 * Approve, reject (with reason), feature, or edit a club listing.
 */
export async function PATCH(request, context) {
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

    const { id } = await context.params;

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

    const parsed = clubAdminUpdateSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors = {};
      for (const issue of parsed.error.issues) {
        const pathKey = issue.path.join(".");
        if (pathKey && !fieldErrors[pathKey]) {
          fieldErrors[pathKey] = [issue.message];
        }
      }
      return apiError({
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted fields.",
        status: 400,
        fieldErrors,
      });
    }

    if (Object.keys(parsed.data).length === 0) {
      return apiError({
        code: "EMPTY_UPDATE",
        message: "No valid update fields were provided.",
        status: 400,
      });
    }

    const updated = await updateAdminClub(id, parsed.data, admin.id);

    revalidatePublicClubPages(
      updated.slug,
      updated.sports.map((s) => s.slug)
    );

    return apiSuccess(updated);
  } catch (error) {
    if (error.code === "NOT_FOUND") {
      return apiError({
        code: "NOT_FOUND",
        message: error.message,
        status: 404,
      });
    }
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

    console.error("PATCH /api/admin/clubs/[id] failed:", error);
    return apiError({
      code: "INTERNAL_ERROR",
      message: "Unable to update club listing.",
      status: 500,
    });
  }
}

/**
 * DELETE /api/admin/clubs/[id]
 * Permanently remove a club listing and clean up its uploaded images.
 */
export async function DELETE(_request, context) {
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

    const { id } = await context.params;
    const deleted = await deleteAdminClub(id);

    revalidatePublicClubPages(deleted.slug);

    return apiSuccess({
      id: deleted.id,
      name: deleted.name,
      deleted: true,
    });
  } catch (error) {
    if (error.code === "NOT_FOUND") {
      return apiError({
        code: "NOT_FOUND",
        message: error.message,
        status: 404,
      });
    }

    console.error("DELETE /api/admin/clubs/[id] failed:", error);
    return apiError({
      code: "INTERNAL_ERROR",
      message: "Unable to delete club listing.",
      status: 500,
    });
  }
}
