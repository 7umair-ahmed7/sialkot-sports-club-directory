import prisma from "@/lib/db";
import { SITE_CONFIG } from "@/lib/constants";
import { isDatabaseConfigured } from "@/lib/utils";

const PUBLIC_CLUB_INCLUDE = {
  location: {
    select: { id: true, name: true, slug: true, city: true },
  },
  sports: {
    include: {
      sportCategory: {
        select: { id: true, name: true, slug: true, icon: true },
      },
    },
  },
  facilities: {
    include: {
      facility: {
        select: { id: true, name: true, slug: true, icon: true },
      },
    },
  },
  images: {
    orderBy: [{ isCover: "desc" }, { sortOrder: "asc" }],
    select: { id: true, url: true, altText: true, isCover: true, sortOrder: true },
  },
};

function formatPublicClub(club) {
  return {
    id: club.id,
    name: club.name,
    slug: club.slug,
    shortDescription: club.shortDescription,
    description: club.description,
    address: club.address,
    location: club.location,
    latitude: club.latitude,
    longitude: club.longitude,
    mapUrl: club.mapUrl,
    phone: club.phone,
    whatsapp: club.whatsapp,
    email: club.email,
    website: club.website,
    socialLinks: club.socialLinks,
    openingHours: club.openingHours,
    isFeatured: club.isFeatured,
    isDemo: club.isDemo,
    sports: club.sports.map((s) => s.sportCategory),
    facilities: club.facilities.map((f) => f.facility),
    images: club.images,
    coverImage: club.images[0] || null,
    createdAt: club.createdAt,
  };
}

/**
 * Query APPROVED clubs with keyword search, sport/location/facility filtering, sorting, and pagination.
 * Submitter private contact fields are never exposed.
 */
export async function getApprovedClubs({
  q = "",
  sport = "",
  location = "",
  facility = "",
  featuredOnly = false,
  sort = "featured",
  page = 1,
  limit = SITE_CONFIG.defaultPageSize,
} = {}) {
  if (!isDatabaseConfigured()) {
    return {
      clubs: [],
      meta: { page: 1, limit, total: 0, totalPages: 0 },
    };
  }

  const where = { status: "APPROVED" };

  if (featuredOnly) {
    where.isFeatured = true;
  }

  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { shortDescription: { contains: q, mode: "insensitive" } },
      { address: { contains: q, mode: "insensitive" } },
      { location: { name: { contains: q, mode: "insensitive" } } },
    ];
  }

  if (sport) {
    where.sports = {
      some: { sportCategory: { slug: sport } },
    };
  }

  if (location) {
    where.location = { slug: location };
  }

  if (facility) {
    where.facilities = {
      some: { facility: { slug: facility } },
    };
  }

  const orderBy =
    sort === "name_asc"
      ? [{ name: "asc" }]
      : sort === "newest"
      ? [{ createdAt: "desc" }]
      : [{ isFeatured: "desc" }, { createdAt: "desc" }];

  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.min(48, Math.max(1, Number(limit) || SITE_CONFIG.defaultPageSize));
  const skip = (safePage - 1) * safeLimit;

  try {
    const [total, clubs] = await Promise.all([
      prisma.club.count({ where }),
      prisma.club.findMany({
        where,
        include: PUBLIC_CLUB_INCLUDE,
        orderBy,
        skip,
        take: safeLimit,
      }),
    ]);

    return {
      clubs: clubs.map(formatPublicClub),
      meta: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages: Math.ceil(total / safeLimit),
      },
    };
  } catch (error) {
    console.error("Failed to fetch approved clubs:", error.message);
    return {
      clubs: [],
      meta: { page: safePage, limit: safeLimit, total: 0, totalPages: 0 },
    };
  }
}

/**
 * Fetch a single APPROVED club by its URL slug.
 */
export async function getApprovedClubBySlug(slug) {
  if (!isDatabaseConfigured() || !slug) return null;

  try {
    const club = await prisma.club.findFirst({
      where: { slug, status: "APPROVED" },
      include: PUBLIC_CLUB_INCLUDE,
    });

    return club ? formatPublicClub(club) : null;
  } catch (error) {
    console.error("Failed to fetch club by slug:", error.message);
    return null;
  }
}

/**
 * Fetch related APPROVED clubs matching any of the same sports or same Sialkot area.
 */
export async function getRelatedClubs({ clubId, locationId, sportIds = [], limit = 3 }) {
  if (!isDatabaseConfigured() || !clubId) return [];

  const orConditions = [];
  if (sportIds.length > 0) {
    orConditions.push({
      sports: { some: { sportCategoryId: { in: sportIds } } },
    });
  }
  if (locationId) {
    orConditions.push({ locationId });
  }

  try {
    const clubs = await prisma.club.findMany({
      where: {
        status: "APPROVED",
        id: { not: clubId },
        ...(orConditions.length > 0 ? { OR: orConditions } : {}),
      },
      include: PUBLIC_CLUB_INCLUDE,
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
      take: limit,
    });

    return clubs.map(formatPublicClub);
  } catch (error) {
    console.error("Failed to fetch related clubs:", error.message);
    return [];
  }
}

/**
 * Fetch high-level directory stats for the home page.
 */
export async function getDirectoryStats() {
  if (!isDatabaseConfigured()) {
    return { clubCount: 0, sportCount: 0, locationCount: 0 };
  }

  try {
    const [clubCount, sportCount, locationCount] = await Promise.all([
      prisma.club.count({ where: { status: "APPROVED" } }),
      prisma.sportCategory.count({ where: { isActive: true } }),
      prisma.location.count(),
    ]);
    return { clubCount, sportCount, locationCount };
  } catch (error) {
    console.error("Failed to fetch directory stats:", error.message);
    return { clubCount: 0, sportCount: 0, locationCount: 0 };
  }
}
