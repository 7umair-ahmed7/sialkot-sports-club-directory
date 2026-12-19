import prisma from "@/lib/db";
import { DAYS_OF_WEEK } from "@/lib/constants";
import { deleteClubImageByUrl } from "@/lib/storage";
import { isDatabaseConfigured } from "@/lib/utils";

const ADMIN_CLUB_INCLUDE = {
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
  reviewedBy: {
    select: { id: true, name: true, email: true },
  },
};

function formatAdminClub(club) {
  return {
    id: club.id,
    name: club.name,
    slug: club.slug,
    shortDescription: club.shortDescription,
    description: club.description,
    address: club.address,
    locationId: club.locationId,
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
    status: club.status,
    rejectionReason: club.rejectionReason,
    submittedByName: club.submittedByName,
    submittedByEmail: club.submittedByEmail,
    submittedByPhone: club.submittedByPhone,
    reviewedAt: club.reviewedAt,
    reviewedBy: club.reviewedBy,
    createdAt: club.createdAt,
    updatedAt: club.updatedAt,
    sports: club.sports.map((s) => s.sportCategory),
    sportCategoryIds: club.sports.map((s) => s.sportCategory.id),
    facilities: club.facilities.map((f) => f.facility),
    facilityIds: club.facilities.map((f) => f.facility.id),
    images: club.images,
    coverImage: club.images[0] || null,
  };
}

/**
 * Fetch clubs and status counts for the admin moderation dashboard.
 */
export async function getAdminClubs({ status = "", q = "" } = {}) {
  if (!isDatabaseConfigured()) {
    return {
      clubs: [],
      counts: { PENDING: 0, APPROVED: 0, REJECTED: 0, ALL: 0 },
    };
  }

  const where = {};
  if (status && ["PENDING", "APPROVED", "REJECTED"].includes(status)) {
    where.status = status;
  }

  if (q?.trim()) {
    const query = q.trim();
    where.OR = [
      { name: { contains: query, mode: "insensitive" } },
      { shortDescription: { contains: query, mode: "insensitive" } },
      { address: { contains: query, mode: "insensitive" } },
      { submittedByName: { contains: query, mode: "insensitive" } },
      { submittedByEmail: { contains: query, mode: "insensitive" } },
      { location: { name: { contains: query, mode: "insensitive" } } },
    ];
  }

  const [pendingCount, approvedCount, rejectedCount, clubs] = await Promise.all([
    prisma.club.count({ where: { status: "PENDING" } }),
    prisma.club.count({ where: { status: "APPROVED" } }),
    prisma.club.count({ where: { status: "REJECTED" } }),
    prisma.club.findMany({
      where,
      include: ADMIN_CLUB_INCLUDE,
      orderBy: [{ createdAt: "desc" }],
    }),
  ]);

  return {
    clubs: clubs.map(formatAdminClub),
    counts: {
      PENDING: pendingCount,
      APPROVED: approvedCount,
      REJECTED: rejectedCount,
      ALL: pendingCount + approvedCount + rejectedCount,
    },
  };
}

/**
 * Update a club's moderation status, featured flag, or profile fields.
 */
export async function updateAdminClub(id, data, adminId) {
  const existing = await prisma.club.findUnique({
    where: { id },
    select: { id: true, slug: true, status: true },
  });

  if (!existing) {
    const err = new Error("Club not found.");
    err.code = "NOT_FOUND";
    throw err;
  }

  if (data.locationId !== undefined) {
    const loc = await prisma.location.findUnique({
      where: { id: data.locationId },
      select: { id: true },
    });
    if (!loc) {
      const err = new Error("Selected Sialkot area does not exist.");
      err.code = "INVALID_LOCATION";
      throw err;
    }
  }

  let uniqueSportIds;
  if (data.sportCategoryIds !== undefined) {
    uniqueSportIds = [...new Set(data.sportCategoryIds)];
    const validSports = await prisma.sportCategory.findMany({
      where: { id: { in: uniqueSportIds }, isActive: true },
      select: { id: true },
    });
    if (validSports.length !== uniqueSportIds.length) {
      const err = new Error("One or more selected sports are invalid.");
      err.code = "INVALID_SPORTS";
      throw err;
    }
  }

  let uniqueFacilityIds;
  if (data.facilityIds !== undefined) {
    uniqueFacilityIds = [...new Set(data.facilityIds)];
    if (uniqueFacilityIds.length > 0) {
      const validFacilities = await prisma.facility.findMany({
        where: { id: { in: uniqueFacilityIds } },
        select: { id: true },
      });
      if (validFacilities.length !== uniqueFacilityIds.length) {
        const err = new Error("One or more selected facilities are invalid.");
        err.code = "INVALID_FACILITIES";
        throw err;
      }
    }
  }

  const updateData = {};

  if (data.name !== undefined) updateData.name = data.name;
  if (data.shortDescription !== undefined) updateData.shortDescription = data.shortDescription;
  if (data.description !== undefined) updateData.description = data.description;
  if (data.address !== undefined) updateData.address = data.address;
  if (data.locationId !== undefined) updateData.locationId = data.locationId;
  if (data.mapUrl !== undefined) updateData.mapUrl = data.mapUrl || null;
  if (data.phone !== undefined) updateData.phone = data.phone;
  if (data.whatsapp !== undefined) updateData.whatsapp = data.whatsapp || null;
  if (data.email !== undefined) updateData.email = data.email || null;
  if (data.website !== undefined) updateData.website = data.website || null;
  if (data.isFeatured !== undefined) updateData.isFeatured = data.isFeatured;

  if (data.socialLinks !== undefined) {
    const socialLinks = {};
    if (data.socialLinks?.facebook?.trim()) {
      socialLinks.facebook = data.socialLinks.facebook.trim();
    }
    if (data.socialLinks?.instagram?.trim()) {
      socialLinks.instagram = data.socialLinks.instagram.trim();
    }
    updateData.socialLinks = Object.keys(socialLinks).length > 0 ? socialLinks : null;
  }

  if (data.openingHours !== undefined) {
    const normalizedHours = {};
    for (const day of DAYS_OF_WEEK) {
      const value = data.openingHours?.[day]?.trim();
      if (value) normalizedHours[day] = value;
    }
    updateData.openingHours = Object.keys(normalizedHours).length > 0 ? normalizedHours : null;
  }

  if (data.status !== undefined) {
    updateData.status = data.status;
    updateData.reviewedAt = new Date();
    updateData.reviewedById = adminId || null;

    if (data.status === "APPROVED") {
      updateData.rejectionReason = null;
    } else if (data.status === "REJECTED") {
      updateData.isFeatured = false;
      updateData.rejectionReason = data.rejectionReason?.trim() || null;
    } else if (data.status === "PENDING") {
      updateData.isFeatured = false;
      updateData.rejectionReason = null;
    }
  } else if (data.rejectionReason !== undefined) {
    updateData.rejectionReason = data.rejectionReason?.trim() || null;
  }

  if (uniqueSportIds !== undefined) {
    updateData.sports = {
      deleteMany: {},
      create: uniqueSportIds.map((sportCategoryId) => ({ sportCategoryId })),
    };
  }

  if (uniqueFacilityIds !== undefined) {
    updateData.facilities = {
      deleteMany: {},
      create: uniqueFacilityIds.map((facilityId) => ({ facilityId })),
    };
  }

  const updated = await prisma.club.update({
    where: { id },
    data: updateData,
    include: ADMIN_CLUB_INCLUDE,
  });

  return formatAdminClub(updated);
}

/**
 * Permanently delete a club and clean up its uploaded images from Supabase Storage.
 */
export async function deleteAdminClub(id) {
  const existing = await prisma.club.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      slug: true,
      images: { select: { url: true } },
    },
  });

  if (!existing) {
    const err = new Error("Club not found.");
    err.code = "NOT_FOUND";
    throw err;
  }

  await prisma.club.delete({ where: { id } });

  if (existing.images?.length > 0) {
    await Promise.allSettled(
      existing.images.map((img) => deleteClubImageByUrl(img.url))
    );
  }

  return existing;
}
