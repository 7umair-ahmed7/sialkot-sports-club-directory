import { createServerSupabaseClient } from "@/lib/supabase/server";
import prisma from "@/lib/db";
import { isDatabaseConfigured, isSupabaseConfigured } from "@/lib/utils";

/**
 * Verify the currently authenticated Supabase user and ensure they exist
 * in the AdminUser table. Returns { user, admin } or null.
 */
export async function getAuthenticatedAdmin() {
  if (!isSupabaseConfigured() || !isDatabaseConfigured()) {
    return null;
  }

  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user?.email) {
      return null;
    }

    const admin = await prisma.adminUser.findUnique({
      where: { email: user.email },
      select: { id: true, email: true, name: true, role: true },
    });

    if (!admin) {
      return null;
    }

    return { user, admin };
  } catch (error) {
    console.error("Admin auth check failed:", error.message);
    return null;
  }
}
