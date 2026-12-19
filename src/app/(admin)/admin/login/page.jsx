import { redirect } from "next/navigation";
import Link from "next/link";
import { Trophy } from "lucide-react";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { getAdminAuthStatus } from "@/lib/auth";
import { SITE_CONFIG } from "@/lib/constants";
import { isSupabaseConfigured } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Sign In",
};

export default async function AdminLoginPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const nextPath =
    typeof resolvedSearchParams?.next === "string"
      ? resolvedSearchParams.next
      : "/admin";

  const supabaseConfigured = isSupabaseConfigured();
  const { user, admin } = await getAdminAuthStatus();

  if (user && admin) {
    redirect("/admin");
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/40 px-4 py-12">
      <Link href="/" className="mb-8 flex items-center gap-2.5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
          <Trophy className="h-5 w-5" />
        </span>
        <span className="text-lg font-extrabold tracking-tight text-secondary">
          {SITE_CONFIG.name}
        </span>
      </Link>

      <AdminLoginForm
        nextPath={nextPath}
        supabaseConfigured={supabaseConfigured}
        unauthorizedEmail={user && !admin ? user.email || "Unknown user" : ""}
      />
    </div>
  );
}
