import { createServerSupabaseClient } from "@/lib/supabase/server";
import prisma from "@/lib/db";
import { isDatabaseConfigured, isSupabaseConfigured } from "@/lib/utils";

/**
 * Inspect the current Supabase Auth user and matching AdminUser record.
 * Returns { user, admin } where either may be null.
 */
export async function getAdminAuthStatus() {
  if (!isSupabaseConfigured() || !isDatabaseConfigured()) {
    return { user: null, admin: null };
  }

  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user?.email) {
      return { user: null, admin: null };
    }

    const admin = await prisma.adminUser.findUnique({
      where: { email: user.email },
      select: { id: true, email: true, name: true, role: true },
    });

    return { user, admin: admin || null };
  } catch (error) {
    console.error("Admin auth check failed:", error.message);
    return { user: null, admin: null };
  }
}

/**
 * Verify the currently authenticated Supabase user and ensure they exist
 * in the AdminUser table. Returns { user, admin } or null.
 */
export async function getAuthenticatedAdmin() {
  const { user, admin } = await getAdminAuthStatus();
  if (!user || !admin) {
    return null;
  }
  return { user, admin };
}
