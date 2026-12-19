import prisma from "@/lib/db";
import { isDatabaseConfigured } from "@/lib/utils";

export const dynamic = "force-dynamic";

function getBaseUrl() {
  const raw = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  return raw.replace(/\/$/, "");
}

export default async function sitemap() {
  const baseUrl = getBaseUrl();

  const staticRoutes = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/clubs`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/sports`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/submit`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  if (!isDatabaseConfigured()) {
    return staticRoutes;
  }

  try {
    const [categories, clubs] = await Promise.all([
      prisma.sportCategory.findMany({
        where: { isActive: true },
        select: { slug: true, updatedAt: true },
      }),
      prisma.club.findMany({
        where: { status: "APPROVED" },
        select: { slug: true, updatedAt: true },
      }),
    ]);

    const categoryRoutes = categories.map((cat) => ({
      url: `${baseUrl}/sports/${cat.slug}`,
      lastModified: cat.updatedAt,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    const clubRoutes = clubs.map((club) => ({
      url: `${baseUrl}/clubs/${club.slug}`,
      lastModified: club.updatedAt,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    return [...staticRoutes, ...categoryRoutes, ...clubRoutes];
  } catch (error) {
    console.error("Failed to generate dynamic sitemap:", error.message);
    return staticRoutes;
  }
}
