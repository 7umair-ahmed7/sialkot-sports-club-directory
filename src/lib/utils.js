import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind CSS classes safely without conflicts.
 * @param  {...import("clsx").ClassValue} inputs
 * @returns {string}
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Convert text to a clean URL-safe slug.
 * @param {string} value
 * @returns {string}
 */
export function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Build a WhatsApp chat URL from a Pakistani phone number.
 * @param {string} phone
 * @param {string} [clubName]
 * @returns {string|null}
 */
export function getWhatsAppUrl(phone, clubName) {
  if (!phone) return null;
  let digits = String(phone).replace(/\D/g, "");
  if (digits.length < 7) return null;
  if (digits.startsWith("0")) {
    digits = `92${digits.slice(1)}`;
  } else if (!digits.startsWith("92") && digits.length === 10) {
    digits = `92${digits}`;
  }
  const text = clubName
    ? `Assalam-o-Alaikum, I found ${clubName} on Sialkot Sports Club Directory and would like more information.`
    : "Assalam-o-Alaikum, I found your club on Sialkot Sports Club Directory.";
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/**
 * Format a phone string for tel: links.
 * @param {string} phone
 * @returns {string|null}
 */
export function getTelUrl(phone) {
  const cleaned = String(phone || "").replace(/[^\d+]/g, "");
  if (cleaned.replace(/\D/g, "").length < 7) return null;
  return `tel:${cleaned}`;
}

/**
 * Check whether the database connection string appears configured.
 * Helps server components render a graceful setup message before Supabase keys are added.
 * @returns {boolean}
 */
export function isDatabaseConfigured() {
  const url = process.env.DATABASE_URL;
  return Boolean(url && !url.includes("YOUR_PROJECT_REF") && !url.includes("YOUR_PASSWORD"));
}

/**
 * Check whether Supabase public credentials appear configured.
 * @returns {boolean}
 */
export function isSupabaseConfigured() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(
    url &&
      key &&
      !url.includes("YOUR_PROJECT_REF") &&
      !key.includes("YOUR_SUPABASE_ANON_KEY")
  );
}

/**
 * Check whether Supabase Storage server credentials appear configured.
 * @returns {boolean}
 */
export function isSupabaseStorageConfigured() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return Boolean(
    url &&
      serviceKey &&
      !url.includes("YOUR_PROJECT_REF") &&
      !serviceKey.includes("YOUR_SUPABASE_SERVICE_ROLE_KEY")
  );
}
