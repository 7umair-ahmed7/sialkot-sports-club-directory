import { redirect } from "next/navigation";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { getAdminClubs } from "@/lib/queries/admin";
import {
  getFacilities,
  getLocations,
  getSportsCategories,
} from "@/lib/queries/reference";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Moderation Dashboard",
};

export default async function AdminDashboardPage() {
  const auth = await getAuthenticatedAdmin();
  if (!auth) {
    redirect("/admin/login");
  }

  const [clubsResult, categories, locations, facilities] = await Promise.all([
    getAdminClubs(),
    getSportsCategories(),
    getLocations(),
    getFacilities(),
  ]);

  return (
    <AdminDashboard
      admin={auth.admin}
      initialClubs={clubsResult.clubs}
      categories={categories}
      locations={locations}
      facilities={facilities}
    />
  );
}
