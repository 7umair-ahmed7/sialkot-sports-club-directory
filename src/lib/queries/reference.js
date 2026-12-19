import prisma from "@/lib/db";
import { isDatabaseConfigured } from "@/lib/utils";

/**
 * Fetch active sports categories ordered for display, including approved club counts.
 */
export async function getSportsCategories() {
  if (!isDatabaseConfigured()) return [];

  try {
    const categories = await prisma.sportCategory.findMany({
      where: { isActive: true },
      orderBy: [{ displayOrder: "asc" }, { name: "asc" }],
      include: {
        _count: {
          select: {
            clubs: {
              where: { club: { status: "APPROVED" } },
            },
          },
        },
      },
    });

    return categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      icon: cat.icon,
      imageUrl: cat.imageUrl,
      clubCount: cat._count.clubs,
    }));
  } catch (error) {
    console.error("Failed to fetch sports categories:", error.message);
    return [];
  }
}

/**
 * Fetch a single active sports category by its URL slug.
 */
export async function getSportCategoryBySlug(slug) {
  if (!isDatabaseConfigured() || !slug) return null;

  try {
    const cat = await prisma.sportCategory.findFirst({
      where: { slug, isActive: true },
      include: {
        _count: {
          select: {
            clubs: {
              where: { club: { status: "APPROVED" } },
            },
          },
        },
      },
    });

    if (!cat) return null;

    return {
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      icon: cat.icon,
      imageUrl: cat.imageUrl,
      clubCount: cat._count.clubs,
    };
  } catch (error) {
    console.error("Failed to fetch sport category by slug:", error.message);
    return null;
  }
}

/**
 * Fetch curated Sialkot locations with approved club counts.
 */
export async function getLocations() {
  if (!isDatabaseConfigured()) return [];

  try {
    const locations = await prisma.location.findMany({
      orderBy: { name: "asc" },
      include: {
        _count: {
          select: {
            clubs: {
              where: { status: "APPROVED" },
            },
          },
        },
      },
    });

    return locations.map((loc) => ({
      id: loc.id,
      name: loc.name,
      slug: loc.slug,
      city: loc.city,
      clubCount: loc._count.clubs,
    }));
  } catch (error) {
    console.error("Failed to fetch locations:", error.message);
    return [];
  }
}

/**
 * Fetch all available facilities for filters and registration forms.
 */
export async function getFacilities() {
  if (!isDatabaseConfigured()) return [];

  try {
    return await prisma.facility.findMany({
      orderBy: { name: "asc" },
    });
  } catch (error) {
    console.error("Failed to fetch facilities:", error.message);
    return [];
  }
}
