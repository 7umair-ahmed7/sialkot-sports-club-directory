const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const SPORT_CATEGORIES = [
  {
    name: "Cricket",
    slug: "cricket",
    description: "Nets, turf wickets, tape-ball grounds, and professional coaching academies.",
    icon: "Target",
    displayOrder: 1,
  },
  {
    name: "Football",
    slug: "football",
    description: "Full-size grass pitches, futsal arenas, and youth football academies.",
    icon: "Dribbble",
    displayOrder: 2,
  },
  {
    name: "Badminton",
    slug: "badminton",
    description: "Indoor wooden and synthetic badminton courts for casual play and coaching.",
    icon: "Feather",
    displayOrder: 3,
  },
  {
    name: "Tennis",
    slug: "tennis",
    description: "Clay and hard tennis courts with floodlights and training sessions.",
    icon: "Disc",
    displayOrder: 4,
  },
  {
    name: "Hockey",
    slug: "hockey",
    description: "Field hockey grounds and clubs celebrating Sialkot's rich hockey tradition.",
    icon: "Flag",
    displayOrder: 5,
  },
  {
    name: "Swimming",
    slug: "swimming",
    description: "Indoor and outdoor swimming pools with coaching and lap lanes.",
    icon: "WavesLadder",
    displayOrder: 6,
  },
  {
    name: "Fitness & Gym",
    slug: "fitness-gym",
    description: "Strength training gyms, CrossFit studios, and personal training centers.",
    icon: "Dumbbell",
    displayOrder: 7,
  },
  {
    name: "Martial Arts",
    slug: "martial-arts",
    description: "Taekwondo, karate, boxing, and mixed martial arts academies.",
    icon: "Swords",
    displayOrder: 8,
  },
  {
    name: "Table Tennis",
    slug: "table-tennis",
    description: "Indoor table tennis halls for competitive practice and recreational play.",
    icon: "Square",
    displayOrder: 9,
  },
  {
    name: "Volleyball",
    slug: "volleyball",
    description: "Outdoor and indoor volleyball courts and neighborhood clubs.",
    icon: "Volleyball",
    displayOrder: 10,
  },
  {
    name: "Padel",
    slug: "padel",
    description: "Glass-walled outdoor and indoor padel tennis courts across Sialkot.",
    icon: "Disc2",
    displayOrder: 11,
  },
  {
    name: "Squash",
    slug: "squash",
    description: "Enclosed indoor squash courts for fitness, coaching, and club play.",
    icon: "Zap",
    displayOrder: 12,
  },
  {
    name: "Snooker",
    slug: "snooker",
    description: "Snooker, pool, and cue sports lounges with full-size tables.",
    icon: "CircleDot",
    displayOrder: 13,
  },
];

const LOCATIONS = [
  { name: "Sialkot Cantt", slug: "sialkot-cantt" },
  { name: "Model Town", slug: "model-town" },
  { name: "Paris Road", slug: "paris-road" },
  { name: "Shahabpura", slug: "shahabpura" },
  { name: "Rangpura", slug: "rangpura" },
  { name: "Kashmiri Mohalla", slug: "kashmiri-mohalla" },
  { name: "Defence Road", slug: "defence-road" },
  { name: "Sambrial Road", slug: "sambrial-road" },
  { name: "Daska Road", slug: "daska-road" },
  { name: "Pasrur Road", slug: "pasrur-road" },
  { name: "Airport Road", slug: "airport-road" },
  { name: "Hajipura", slug: "hajipura" },
  { name: "Muradpur", slug: "muradpur" },
  { name: "Wazirabad Road", slug: "wazirabad-road" },
  { name: "Pakka Garha", slug: "pakka-garha" },
  { name: "Jammu Road", slug: "jammu-road" },
  { name: "Pakki Kotli", slug: "pakki-kotli" },
  { name: "Sialkot City", slug: "sialkot-city" },
];

const FACILITIES = [
  { name: "Floodlights", slug: "floodlights", icon: "Sun" },
  { name: "Parking", slug: "parking", icon: "Car" },
  { name: "Changing Rooms", slug: "changing-rooms", icon: "Shirt" },
  { name: "Professional Coaching", slug: "professional-coaching", icon: "GraduationCap" },
  { name: "Indoor Court", slug: "indoor-court", icon: "Home" },
  { name: "Artificial Turf", slug: "artificial-turf", icon: "Layers" },
  { name: "Drinking Water", slug: "drinking-water", icon: "Droplets" },
  { name: "Cafeteria", slug: "cafeteria", icon: "Coffee" },
  { name: "Seating Area", slug: "seating-area", icon: "Armchair" },
  { name: "First Aid", slug: "first-aid", icon: "Cross" },
  { name: "Locker Room", slug: "locker-room", icon: "Lock" },
  { name: "Separate Women Timings", slug: "separate-women-timings", icon: "Users" },
];

const STANDARD_HOURS = {
  Monday: "06:00 AM - 10:00 PM",
  Tuesday: "06:00 AM - 10:00 PM",
  Wednesday: "06:00 AM - 10:00 PM",
  Thursday: "06:00 AM - 10:00 PM",
  Friday: "03:00 PM - 11:00 PM",
  Saturday: "06:00 AM - 11:00 PM",
  Sunday: "07:00 AM - 10:00 PM",
};

const DEMO_CLUBS = [
  {
    name: "Cantt Cricket Academy (Demo)",
    slug: "cantt-cricket-academy-demo",
    shortDescription: "Demo listing — Turf & cement practice nets with certified youth coaching in Sialkot Cantt.",
    description:
      "[DEMO DATA] Cantt Cricket Academy is a sample directory listing representing a structured cricket training facility in Sialkot Cantt. It features multiple turf and cement practice strips, bowling machines, evening floodlights, and age-group coaching sessions for U-13, U-16, and U-19 players. Replace this record once verified club details are collected.",
    address: "Near Aziz Bhatti Shaheed Road, Sialkot Cantt",
    locationSlug: "sialkot-cantt",
    phone: "0300-0000101",
    whatsapp: "0300-0000101",
    email: "demo.cricket@example.com",
    mapUrl: "https://maps.google.com/?q=Sialkot+Cantt",
    isFeatured: true,
    isDemo: true,
    status: "APPROVED",
    sportSlugs: ["cricket"],
    facilitySlugs: ["floodlights", "parking", "professional-coaching", "changing-rooms", "drinking-water", "first-aid"],
    openingHours: STANDARD_HOURS,
    imageUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Chenab Football & Futsal Arena (Demo)",
    slug: "chenab-football-futsal-arena-demo",
    shortDescription: "Demo listing — Floodlit 5-a-side and 7-a-side artificial turf football arena off Defence Road.",
    description:
      "[DEMO DATA] A sample listing for a modern futsal and football complex serving players across Defence Road and surrounding neighborhoods. Equipped with shock-absorbent artificial turf, bright LED floodlights for night matches, spectator seating, and weekend youth drills.",
    address: "Main Defence Road, Near Industrial Estate, Sialkot",
    locationSlug: "defence-road",
    phone: "0300-0000102",
    whatsapp: "0300-0000102",
    email: "demo.football@example.com",
    mapUrl: "https://maps.google.com/?q=Defence+Road+Sialkot",
    isFeatured: true,
    isDemo: true,
    status: "APPROVED",
    sportSlugs: ["football"],
    facilitySlugs: ["artificial-turf", "floodlights", "parking", "cafeteria", "seating-area", "drinking-water"],
    openingHours: {
      ...STANDARD_HOURS,
      Saturday: "04:00 PM - 01:00 AM",
      Sunday: "04:00 PM - 12:00 AM",
    },
    imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Model Town Indoor Badminton Hall (Demo)",
    slug: "model-town-indoor-badminton-hall-demo",
    shortDescription: "Demo listing — Four synthetic indoor badminton courts with evening coaching and table tennis.",
    description:
      "[DEMO DATA] Sample listing for an indoor racquet sports center in Model Town, Sialkot. Includes non-slip synthetic mats, glare-free overhead lighting, dedicated women-only morning sessions, and an adjacent table tennis area.",
    address: "Block B, Model Town, Sialkot",
    locationSlug: "model-town",
    phone: "0300-0000103",
    whatsapp: "0300-0000103",
    email: "demo.badminton@example.com",
    mapUrl: "https://maps.google.com/?q=Model+Town+Sialkot",
    isFeatured: true,
    isDemo: true,
    status: "APPROVED",
    sportSlugs: ["badminton", "table-tennis"],
    facilitySlugs: ["indoor-court", "parking", "changing-rooms", "locker-room", "separate-women-timings", "drinking-water"],
    openingHours: STANDARD_HOURS,
    imageUrl: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Paris Road Lawn Tennis Club (Demo)",
    slug: "paris-road-lawn-tennis-club-demo",
    shortDescription: "Demo listing — Floodlit hard and clay tennis courts with private and group lessons.",
    description:
      "[DEMO DATA] Sample tennis club profile representing a family-friendly outdoor court facility near Paris Road. Features well-maintained courts, hitting walls, shaded seating, and weekend ladder matches for beginners and experienced players.",
    address: "Paris Road, Near Kutchery Chowk, Sialkot",
    locationSlug: "paris-road",
    phone: "0300-0000104",
    whatsapp: "0300-0000104",
    email: "demo.tennis@example.com",
    mapUrl: "https://maps.google.com/?q=Paris+Road+Sialkot",
    isFeatured: true,
    isDemo: true,
    status: "APPROVED",
    sportSlugs: ["tennis"],
    facilitySlugs: ["floodlights", "parking", "professional-coaching", "seating-area", "cafeteria"],
    openingHours: STANDARD_HOURS,
    imageUrl: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Shahabpura Hockey & Sports Club (Demo)",
    slug: "shahabpura-hockey-sports-club-demo",
    shortDescription: "Demo listing — Historic-style community field hockey club with morning youth training.",
    description:
      "[DEMO DATA] A placeholder listing celebrating Sialkot's strong field hockey heritage. Hosts morning practice sessions, stick-work clinics for school students, and friendly district-level matches.",
    address: "Main Shahabpura Road, Sialkot",
    locationSlug: "shahabpura",
    phone: "0300-0000105",
    whatsapp: "0300-0000105",
    email: "demo.hockey@example.com",
    mapUrl: "https://maps.google.com/?q=Shahabpura+Sialkot",
    isFeatured: false,
    isDemo: true,
    status: "APPROVED",
    sportSlugs: ["hockey", "volleyball"],
    facilitySlugs: ["professional-coaching", "changing-rooms", "drinking-water", "first-aid", "seating-area"],
    openingHours: {
      ...STANDARD_HOURS,
      Monday: "05:30 AM - 08:30 PM",
      Sunday: "06:00 AM - 07:00 PM",
    },
    imageUrl: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Iqbal Aquatics & Fitness Center (Demo)",
    slug: "iqbal-aquatics-fitness-center-demo",
    shortDescription: "Demo listing — Heated lap pool and modern strength gym with separate family schedules.",
    description:
      "[DEMO DATA] Sample multi-facility fitness and swimming club off Sambrial Road. Combines a multi-lane swimming pool with certified lifeguards and a full cardio & weight-training studio.",
    address: "Sambrial Road, Near Airport Turn, Sialkot",
    locationSlug: "sambrial-road",
    phone: "0300-0000106",
    whatsapp: "0300-0000106",
    email: "demo.aquatics@example.com",
    mapUrl: "https://maps.google.com/?q=Sambrial+Road+Sialkot",
    isFeatured: true,
    isDemo: true,
    status: "APPROVED",
    sportSlugs: ["swimming", "fitness-gym"],
    facilitySlugs: ["indoor-court", "parking", "locker-room", "changing-rooms", "separate-women-timings", "first-aid"],
    openingHours: STANDARD_HOURS,
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Rangpura Combat & Taekwondo Dojo (Demo)",
    slug: "rangpura-combat-taekwondo-dojo-demo",
    shortDescription: "Demo listing — Padded indoor dojo for Taekwondo, karate, and youth boxing classes.",
    description:
      "[DEMO DATA] Sample martial arts academy serving Rangpura and Kashmiri Mohalla. Offers belt progression programs for kids and teens, self-defense workshops, and conditioning classes.",
    address: "Near Rangpura Chowk, Sialkot",
    locationSlug: "rangpura",
    phone: "0300-0000107",
    whatsapp: "0300-0000107",
    email: "demo.dojo@example.com",
    mapUrl: "https://maps.google.com/?q=Rangpura+Sialkot",
    isFeatured: false,
    isDemo: true,
    status: "APPROVED",
    sportSlugs: ["martial-arts", "fitness-gym"],
    facilitySlugs: ["indoor-court", "professional-coaching", "locker-room", "first-aid", "drinking-water"],
    openingHours: {
      ...STANDARD_HOURS,
      Monday: "04:00 PM - 10:00 PM",
      Tuesday: "04:00 PM - 10:00 PM",
      Wednesday: "04:00 PM - 10:00 PM",
      Thursday: "04:00 PM - 10:00 PM",
    },
    imageUrl: "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Daska Road Rising Stars Cricket Ground (Demo - Pending)",
    slug: "daska-road-rising-stars-cricket-ground-demo",
    shortDescription: "Demo pending submission — awaiting admin approval in the moderation dashboard.",
    description:
      "[DEMO PENDING RECORD] Sample club submitted through the public registration flow to demonstrate the mandatory admin approval workflow.",
    address: "Daska Road, Near Adda Shahbaz Khan, Sialkot",
    locationSlug: "daska-road",
    phone: "0300-0000108",
    whatsapp: "0300-0000108",
    email: "demo.pending@example.com",
    mapUrl: "https://maps.google.com/?q=Daska+Road+Sialkot",
    isFeatured: false,
    isDemo: true,
    status: "PENDING",
    submittedByName: "Demo Club Manager",
    submittedByEmail: "manager.demo@example.com",
    submittedByPhone: "0300-0000199",
    sportSlugs: ["cricket", "football"],
    facilitySlugs: ["parking", "floodlights", "drinking-water"],
    openingHours: STANDARD_HOURS,
    imageUrl: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80",
  },
];

async function main() {
  console.log("Seeding Sialkot Sports Club Directory database...");

  const categoryMap = {};
  for (const cat of SPORT_CATEGORIES) {
    const record = await prisma.sportCategory.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        icon: cat.icon,
        displayOrder: cat.displayOrder,
      },
      create: cat,
    });
    categoryMap[cat.slug] = record.id;
  }

  const locationMap = {};
  for (const loc of LOCATIONS) {
    const record = await prisma.location.upsert({
      where: { slug: loc.slug },
      update: { name: loc.name },
      create: { ...loc, city: "Sialkot" },
    });
    locationMap[loc.slug] = record.id;
  }

  const facilityMap = {};
  for (const fac of FACILITIES) {
    const record = await prisma.facility.upsert({
      where: { slug: fac.slug },
      update: { name: fac.name, icon: fac.icon },
      create: fac,
    });
    facilityMap[fac.slug] = record.id;
  }

  const referenceOnly =
    process.argv.includes("--reference-only") ||
    process.env.SEED_DEMO_CLUBS === "false";

  if (referenceOnly) {
    console.log("Reference-only mode enabled: skipping demo clubs.");
    console.log("Seed completed successfully.");
    return;
  }

  for (const clubData of DEMO_CLUBS) {
    const locationId = locationMap[clubData.locationSlug];
    if (!locationId) continue;

    const existing = await prisma.club.findUnique({ where: { slug: clubData.slug } });
    if (existing) {
      console.log(`  - Skipping existing demo club: ${clubData.name}`);
      continue;
    }

    await prisma.club.create({
      data: {
        name: clubData.name,
        slug: clubData.slug,
        shortDescription: clubData.shortDescription,
        description: clubData.description,
        address: clubData.address,
        locationId,
        mapUrl: clubData.mapUrl,
        phone: clubData.phone,
        whatsapp: clubData.whatsapp,
        email: clubData.email,
        openingHours: clubData.openingHours,
        isFeatured: clubData.isFeatured,
        isDemo: clubData.isDemo,
        status: clubData.status,
        submittedByName: clubData.submittedByName || null,
        submittedByEmail: clubData.submittedByEmail || null,
        submittedByPhone: clubData.submittedByPhone || null,
        sports: {
          create: clubData.sportSlugs
            .filter((s) => categoryMap[s])
            .map((s) => ({ sportCategoryId: categoryMap[s] })),
        },
        facilities: {
          create: clubData.facilitySlugs
            .filter((f) => facilityMap[f])
            .map((f) => ({ facilityId: facilityMap[f] })),
        },
        images: clubData.imageUrl
          ? {
              create: [
                {
                  url: clubData.imageUrl,
                  altText: `${clubData.name} photo`,
                  isCover: true,
                  sortOrder: 0,
                },
              ],
            }
          : undefined,
      },
    });
    console.log(`  + Created demo club: ${clubData.name} [${clubData.status}]`);
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
