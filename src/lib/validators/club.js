import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .url("Please enter a valid URL starting with https:// or http://")
  .optional()
  .or(z.literal(""));

const optionalEmail = z
  .string()
  .trim()
  .email("Please enter a valid email address")
  .optional()
  .or(z.literal(""));

const phoneFormatMessage =
  "Please enter a valid phone number (e.g. 0300-1234567 or 052-4261234)";

function isValidPhone(val) {
  if (!/^[\d\s+\-()]+$/.test(val)) return false;
  const digits = val.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

const requiredPhone = z
  .string()
  .trim()
  .min(7, "Please enter a valid phone number")
  .max(25, "Phone number is too long")
  .refine(isValidPhone, phoneFormatMessage);

const optionalPhone = z
  .string()
  .trim()
  .max(25, "Phone number is too long")
  .refine((val) => !val || isValidPhone(val), phoneFormatMessage)
  .optional()
  .or(z.literal(""));

/**
 * Shared validation schema for club registration submissions.
 * Used by both the React Hook Form UI and POST /api/clubs.
 */
export const clubSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Club name must be at least 3 characters")
    .max(120, "Club name must be under 120 characters"),
  shortDescription: z
    .string()
    .trim()
    .min(15, "Please provide a brief summary (at least 15 characters)")
    .max(200, "Short description must be under 200 characters"),
  description: z
    .string()
    .trim()
    .min(40, "Please describe the club in at least 40 characters")
    .max(4000, "Description must be under 4000 characters"),
  address: z
    .string()
    .trim()
    .min(8, "Please provide the full street address")
    .max(300, "Address is too long"),
  locationId: z.string().trim().min(1, "Please select a Sialkot area"),
  mapUrl: optionalUrl,
  phone: requiredPhone,
  whatsapp: optionalPhone,
  email: optionalEmail,
  website: optionalUrl,
  socialLinks: z
    .object({
      facebook: optionalUrl,
      instagram: optionalUrl,
    })
    .optional(),
  openingHours: z.record(z.string(), z.string().max(60)).optional(),
  sportCategoryIds: z
    .array(z.string().min(1))
    .min(1, "Select at least one sport offered by the club"),
  facilityIds: z.array(z.string().min(1)).optional().default([]),
  images: z
    .array(
      z.object({
        url: z.string().url(),
        altText: z.string().max(150).optional(),
        isCover: z.boolean().optional(),
      })
    )
    .max(6, "You can upload up to 6 images")
    .optional()
    .default([]),
  submittedByName: z
    .string()
    .trim()
    .min(2, "Your name is required")
    .max(100),
  submittedByEmail: z
    .string()
    .trim()
    .email("Please enter a valid email for verification updates"),
  submittedByPhone: requiredPhone,
  // Honeypot anti-spam field — real users leave it empty.
  companyWebsite: z.string().max(0).optional().or(z.literal("")),
});

/**
 * Query parameter validator for public club listing and search.
 */
export const clubFilterSchema = z.object({
  q: z.string().trim().max(100).optional(),
  sport: z.string().trim().max(80).optional(),
  location: z.string().trim().max(80).optional(),
  facility: z.string().trim().max(80).optional(),
  sort: z.enum(["featured", "newest", "name_asc"]).optional().default("featured"),
  page: z.coerce.number().int().min(1).max(500).optional().default(1),
  limit: z.coerce.number().int().min(1).max(48).optional().default(12),
});

/**
 * Admin moderation action payload validator.
 */
export const clubModerationSchema = z.object({
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]).optional(),
  rejectionReason: z.string().trim().max(500).optional().or(z.literal("")),
  isFeatured: z.boolean().optional(),
});

/**
 * Full admin update payload validator (moderation + inline club editing).
 */
export const clubAdminUpdateSchema = clubModerationSchema.extend({
  name: z
    .string()
    .trim()
    .min(3, "Club name must be at least 3 characters")
    .max(120, "Club name must be under 120 characters")
    .optional(),
  shortDescription: z
    .string()
    .trim()
    .min(15, "Short description must be at least 15 characters")
    .max(200, "Short description must be under 200 characters")
    .optional(),
  description: z
    .string()
    .trim()
    .min(40, "Full description must be at least 40 characters")
    .max(4000, "Description must be under 4000 characters")
    .optional(),
  address: z
    .string()
    .trim()
    .min(8, "Please provide the full street address")
    .max(300, "Address is too long")
    .optional(),
  locationId: z.string().trim().min(1, "Please select a Sialkot area").optional(),
  mapUrl: optionalUrl,
  phone: requiredPhone.optional(),
  whatsapp: optionalPhone,
  email: optionalEmail,
  website: optionalUrl,
  socialLinks: z
    .object({
      facebook: optionalUrl,
      instagram: optionalUrl,
    })
    .optional(),
  openingHours: z.record(z.string(), z.string().max(60)).optional(),
  sportCategoryIds: z
    .array(z.string().min(1))
    .min(1, "Select at least one sport offered by the club")
    .optional(),
  facilityIds: z.array(z.string().min(1)).optional(),
});
