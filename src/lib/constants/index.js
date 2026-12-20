export const SITE_CONFIG = {
  name: "Sialkot Sports Hub",
  fullTitle: "Sialkot Sports Club Directory",
  logoPath: "/assets/aistudio/logo1_4d48948f.png",
  description:
    "Discover and explore verified sports clubs, courts, grounds, and coaching academies across Sialkot, Pakistan.",
  city: "Sialkot",
  country: "Pakistan",
  defaultPageSize: 12,
  maxUploadSizeMb: 5,
  maxClubImages: 6,
  storageBucket: process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET || "club-images",
};

export const CLUB_STATUS_META = {
  PENDING: {
    label: "Pending Review",
    className: "bg-amber-50 text-amber-800 border-amber-200",
  },
  APPROVED: {
    label: "Approved",
    className: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  REJECTED: {
    label: "Rejected",
    className: "bg-rose-50 text-rose-800 border-rose-200",
  },
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/sports", label: "Sports" },
  { href: "/clubs", label: "Explore Clubs" },
  { href: "/about", label: "About" },
];

export const DAYS_OF_WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured First" },
  { value: "newest", label: "Newest Added" },
  { value: "name_asc", label: "Name (A–Z)" },
];
