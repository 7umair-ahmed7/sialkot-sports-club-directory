const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const NEW_CATEGORIES = [
  {
    name: "Padel",
    slug: "padel",
    description: "Glass-walled outdoor and indoor padel tennis courts across Sialkot.",
    icon: "Disc",
    displayOrder: 11,
  },
  {
    name: "Squash",
    slug: "squash",
    description: "Enclosed indoor squash courts for fitness, coaching, and club play.",
    icon: "Square",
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

const NEW_LOCATIONS = [
  { name: "Muradpur", slug: "muradpur" },
  { name: "Wazirabad Road", slug: "wazirabad-road" },
  { name: "Pakka Garha", slug: "pakka-garha" },
  { name: "Jammu Road", slug: "jammu-road" },
  { name: "Pakki Kotli", slug: "pakki-kotli" },
  { name: "Sialkot City", slug: "sialkot-city" },
];

const DIRECTORY_CLUBS = [
  // ========================
  // CRICKET (11)
  // ========================
  {
    name: "Passion of Victory Cricket Club",
    slug: "passion-of-victory-cricket-club",
    shortDescription:
      "Cricket club and indoor net facility located on Main Green Wood Street, Sialkot.",
    description:
      "Passion of Victory Cricket Club is a local cricket club and training space situated on the third floor along Main Green Wood Street in central Sialkot. Listed on local booking directories for practice sessions and youth/domestic cricket bookings.",
    address: "Third Floor, Main Green Wood Street, Sialkot",
    locationSlug: "sialkot-city",
    phone: "0341 5543277",
    whatsapp: "0341 5543277",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Main+Green+Wood+Street+Sialkot",
    sportSlugs: ["cricket"],
    facilitySlugs: ["indoor-court", "professional-coaching", "drinking-water"],
    isFeatured: false,
  },
  {
    name: "MRI Cricket Club",
    slug: "mri-cricket-club",
    shortDescription:
      "24-hour indoor cricket club and net venue in Chowni Sulehriyan, Sialkot.",
    description:
      "MRI Cricket Club operates in Chowni Sulehriyan, Sialkot, offering a 24-hour indoor cricket venue for night matches, corporate bookings, and local practice sessions.",
    address: "Chowni Sulehriyan, Sialkot",
    locationSlug: "sialkot-city",
    phone: "0307 6335853",
    whatsapp: "0307 6335853",
    website: "https://mrigroup.com.pk",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Chowni+Sulehriyan+Sialkot",
    openingHours: {
      Monday: "Open 24 Hours",
      Tuesday: "Open 24 Hours",
      Wednesday: "Open 24 Hours",
      Thursday: "Open 24 Hours",
      Friday: "Open 24 Hours",
      Saturday: "Open 24 Hours",
      Sunday: "Open 24 Hours",
    },
    sportSlugs: ["cricket"],
    facilitySlugs: ["indoor-court", "floodlights", "drinking-water", "seating-area"],
    isFeatured: false,
  },
  {
    name: "Aamir Waseem International Cricket Academy",
    slug: "aamir-waseem-international-cricket-academy",
    shortDescription:
      "Grassroots cricket coaching academy on Hundali Road, Charind, founded in memory of cricketer Aamer Wasim.",
    description:
      "Aamir Waseem International Cricket Academy is a well-regarded cricket training academy on Hundali Road opposite Sardaraan Welfare Hospital in Charind, Sialkot. Established in memory of late first-class cricketer Aamer Wasim, it focuses on grassroots coaching, net practice, and mentoring young Sialkot cricketers.",
    address: "Hundali Road, opposite Sardaraan Welfare Hospital, Charind, Sialkot",
    locationSlug: "sialkot-city",
    phone: "0332 3257042",
    whatsapp: "0332 3257042",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Hundali+Road+Charind+Sialkot",
    sportSlugs: ["cricket"],
    facilitySlugs: ["professional-coaching", "drinking-water", "parking", "first-aid"],
    isFeatured: true,
  },
  {
    name: "MT Cricket Academy",
    slug: "mt-cricket-academy",
    shortDescription:
      "Model Town cricket coaching academy offering structured training for boys and girls.",
    description:
      "MT Cricket Academy (Model Town Cricket Academy) is located on Ali Ul Haq Road near Touheed Masjid in Model Town, Sialkot. It features qualified coaches delivering structured skill development, fitness, and match-awareness programs for young cricketers.",
    address: "Ali Ul Haq Road, near Touheed Masjid, Model Town, Sialkot",
    locationSlug: "model-town",
    phone: "0333 6144846",
    whatsapp: "0333 6144846",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Ali+Ul+Haq+Road+Model+Town+Sialkot",
    sportSlugs: ["cricket"],
    facilitySlugs: ["professional-coaching", "drinking-water", "parking", "seating-area"],
    isFeatured: false,
  },
  {
    name: "Ball Club Cricket Ground",
    slug: "ball-club-cricket-ground",
    shortDescription:
      "24-hour cricket ground and indoor pitch venue on Head Marala Road, Muradpur, Sialkot.",
    description:
      "Ball Club Cricket Ground is an active cricket ground and indoor booking venue on Head Marala Road in Muradpur, Sialkot. Available around the clock for team practice, tape-ball fixtures, and group slot bookings.",
    address: "Head Marala Road, Muradpur, Sialkot",
    locationSlug: "muradpur",
    phone: "0321 6284878",
    whatsapp: "0321 6284878",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Head+Marala+Road+Muradpur+Sialkot",
    openingHours: {
      Monday: "Open 24 Hours",
      Tuesday: "Open 24 Hours",
      Wednesday: "Open 24 Hours",
      Thursday: "Open 24 Hours",
      Friday: "Open 24 Hours",
      Saturday: "Open 24 Hours",
      Sunday: "Open 24 Hours",
    },
    sportSlugs: ["cricket"],
    facilitySlugs: ["floodlights", "artificial-turf", "parking", "drinking-water"],
    isFeatured: false,
  },
  {
    name: "Cric Arena",
    slug: "cric-arena-hajipura",
    shortDescription:
      "Floodlit synthetic-turf indoor cricket arena on Haji Pura Road, Hajipura, Sialkot.",
    description:
      "Cric Arena is an indoor cricket turf arena on Haji Pura Road near Hascol Pump in Hajipura, Sialkot. Popular for evening and late-night tape-ball and hard-court indoor cricket matches on match-ready synthetic turf.",
    address: "Haji Pura Road, near Hascol Pump, Hajipura, Sialkot",
    locationSlug: "hajipura",
    phone: "0324 9561411",
    whatsapp: "0324 9561411",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Haji+Pura+Road+Sialkot",
    sportSlugs: ["cricket"],
    facilitySlugs: ["indoor-court", "artificial-turf", "floodlights", "drinking-water", "seating-area"],
    isFeatured: false,
  },
  {
    name: "AB Indoor Cricket",
    slug: "ab-indoor-cricket",
    shortDescription:
      "Indoor cricket venue in Pakki Kotli / Kot Pir Shah for recreational matches and tournaments.",
    description:
      "AB Indoor Cricket is a top-rated indoor cricket arena in Pakki Kotli / Kot Pir Shah, Sialkot. Frequently booked for evening friendly matches, local tournaments, and hourly group slots.",
    address: "Pakki Kotli / Kot Pir Shah, Sialkot",
    locationSlug: "pakki-kotli",
    phone: "0309 6110006",
    whatsapp: "0309 6110006",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Pakki+Kotli+Sialkot",
    sportSlugs: ["cricket"],
    facilitySlugs: ["indoor-court", "artificial-turf", "floodlights", "parking", "drinking-water"],
    isFeatured: false,
  },
  {
    name: "Al-Wearing & Sports Club",
    slug: "al-wearing-and-sports-club",
    shortDescription:
      "Local cricket and community sports facility in New Kaloni, Usman Nagar, Pakka Garha Ghumman.",
    description:
      "Al-Wearing & Sports Club serves players in New Kaloni, Usman Nagar, Pakka Garha Ghumman, Sialkot, providing local sports facility access for neighborhood cricket and recreational play.",
    address: "New Kaloni, Usman Nagar, Pakka Garha Ghumman, Sialkot",
    locationSlug: "pakka-garha",
    phone: "0321 3622432",
    whatsapp: "0321 3622432",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Pakka+Garha+Ghumman+Sialkot",
    sportSlugs: ["cricket"],
    facilitySlugs: ["drinking-water", "seating-area"],
    isFeatured: false,
  },
  {
    name: "Faraz Sports Cricket Ground",
    slug: "faraz-sports-cricket-ground",
    shortDescription:
      "Floodlit cricket ground at 7 Km Dakwala, Daska Road, Sialkot supporting evening matches.",
    description:
      "Faraz Sports Cricket Ground is an established cricket ground and venue located at 7 Km, Dakwala on Daska Road, Sialkot. Equipped with ground lighting for evening and night matches alongside daytime bookings.",
    address: "7 Km, Dakwala, Daska Road, Sialkot",
    locationSlug: "daska-road",
    phone: "0337 4253077",
    whatsapp: "0337 4253077",
    website: "https://farazsports.com",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Faraz+Sports+Daska+Road+Sialkot",
    openingHours: {
      Monday: "08:00 AM - 09:00 PM",
      Tuesday: "08:00 AM - 09:00 PM",
      Wednesday: "08:00 AM - 09:00 PM",
      Thursday: "08:00 AM - 09:00 PM",
      Friday: "08:00 AM - 09:00 PM",
      Saturday: "09:00 AM - 08:00 PM",
    },
    sportSlugs: ["cricket"],
    facilitySlugs: ["floodlights", "parking", "seating-area", "drinking-water"],
    isFeatured: false,
  },
  {
    name: "Strength Cricket Academy",
    slug: "strength-cricket-academy",
    shortDescription:
      "Cricket coaching and conditioning academy on Pasrur Road near Nawaz Sharif Hockey Stadium.",
    description:
      "Strength Cricket Academy sits on Pasrur Road near Nawaz Sharif Hockey Stadium in Sialkot, offering dedicated net practice, athletic conditioning, and structured cricket coaching.",
    address: "Pasrur Road, near Nawaz Sharif Hockey Stadium, Sialkot",
    locationSlug: "pasrur-road",
    phone: "0300 9464006",
    whatsapp: "0300 9464006",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Nawaz+Sharif+Hockey+Stadium+Pasrur+Road+Sialkot",
    sportSlugs: ["cricket"],
    facilitySlugs: ["professional-coaching", "drinking-water", "parking", "first-aid"],
    isFeatured: false,
  },
  {
    name: "Chaudhry Sports Complex",
    slug: "chaudhry-sports-complex",
    shortDescription:
      "Indoor cricket and sports complex on Umer Farooq Road / Cantt side, open daily till 10 PM.",
    description:
      "Chaudhry Sports Complex (also referenced locally alongside Saeed Shaheed Road sports complex listings) provides indoor cricket and multi-activity court access in Sialkot, generally operating daily from 8:00 AM to 10:00 PM.",
    address: "Umer Farooq Road, Sialkot",
    locationSlug: "sialkot-city",
    phone: "0300 6141363",
    whatsapp: "0300 6141363",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Umer+Farooq+Road+Sialkot",
    openingHours: {
      Monday: "08:00 AM - 10:00 PM",
      Tuesday: "08:00 AM - 10:00 PM",
      Wednesday: "08:00 AM - 10:00 PM",
      Thursday: "08:00 AM - 10:00 PM",
      Friday: "08:00 AM - 10:00 PM",
      Saturday: "08:00 AM - 10:00 PM",
      Sunday: "08:00 AM - 10:00 PM",
    },
    sportSlugs: ["cricket"],
    facilitySlugs: ["indoor-court", "parking", "drinking-water", "seating-area"],
    isFeatured: false,
  },

  // ========================
  // FOOTBALL (5)
  // ========================
  {
    name: "Sialkot City Football Academy",
    slug: "sialkot-city-football-academy",
    shortDescription:
      "Youth and skill-development football academy training at Chawinda Ground, Sialkot Cantt.",
    description:
      "Sialkot City Football Academy conducts structured football training and skill-development sessions at Chawinda Ground in Sialkot Cantt. Call or message via WhatsApp for daily training batch schedules.",
    address: "Chawinda Ground, Sialkot Cantt",
    locationSlug: "sialkot-cantt",
    phone: "0333 8763926",
    whatsapp: "0333 8763926",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Chawinda+Ground+Sialkot+Cantt",
    sportSlugs: ["football"],
    facilitySlugs: ["professional-coaching", "drinking-water", "parking"],
    isFeatured: false,
  },
  {
    name: "Dragon Force Sialkot",
    slug: "dragon-force-sialkot",
    shortDescription:
      "Pakistan’s official FC Porto Dragon Force football academy at Victory Sports Complex, Sialkot Cantt.",
    description:
      "Dragon Force Sialkot is Pakistan’s official FC Porto Dragon Force football academy, established at Victory Sports Complex in Sialkot Cantt in partnership with Forward Sports and Sialkot Football Academy. Offers international-methodology youth coaching and afternoon/evening training programs.",
    address: "Victory Sports Complex, Sialkot Cantt",
    locationSlug: "sialkot-cantt",
    phone: "0345 7072901",
    whatsapp: "0345 7072901",
    website: "https://dragonforce.com.pk",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Victory+Sports+Complex+Sialkot+Cantt",
    sportSlugs: ["football"],
    facilitySlugs: [
      "artificial-turf",
      "professional-coaching",
      "floodlights",
      "changing-rooms",
      "parking",
      "first-aid",
    ],
    isFeatured: true,
  },
  {
    name: "Grafico Football",
    slug: "grafico-football",
    shortDescription:
      "Football venue and turf listing on Kashmir Road, Muradpur, Sialkot.",
    description:
      "Grafico Football is listed on Kashmir Road in Muradpur, Sialkot, with local football turf and equipment ties. Contact ahead to confirm pitch availability and daytime operating hours.",
    address: "Kashmir Road, Muradpur, Sialkot",
    locationSlug: "muradpur",
    phone: "0304 5701082",
    whatsapp: "0304 5701082",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kashmir+Road+Muradpur+Sialkot",
    openingHours: {
      Monday: "10:00 AM - 05:30 PM",
      Tuesday: "10:00 AM - 05:30 PM",
      Wednesday: "10:00 AM - 05:30 PM",
      Thursday: "10:00 AM - 05:30 PM",
      Friday: "10:00 AM - 05:30 PM",
      Saturday: "10:30 AM - 05:00 PM",
      Sunday: "Closed",
    },
    sportSlugs: ["football"],
    facilitySlugs: ["artificial-turf", "parking", "drinking-water"],
    isFeatured: false,
  },
  {
    name: "Starpak Football Club",
    slug: "starpak-football-club",
    shortDescription:
      "Sialkot-based football club affiliated with the Starpak sports group on Wazirabad Road.",
    description:
      "Starpak Football Club is associated with Starpak Sports Group near Village Noul on Wazirabad Road, Sialkot. Inquiries for club fixtures and ground schedules can be directed through Starpak’s listed office contacts.",
    address: "Near Village Noul, Wazirabad Road, Sialkot",
    locationSlug: "wazirabad-road",
    phone: "052-3556612",
    email: "starpakcentral@starpak.com.pk",
    website: "https://www.starpak.com.pk",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Starpak+Wazirabad+Road+Noul+Sialkot",
    sportSlugs: ["football"],
    facilitySlugs: ["parking", "drinking-water"],
    isFeatured: false,
  },
  {
    name: "Forward Sports Football Club",
    slug: "forward-sports-football-club",
    shortDescription:
      "Football club and player-development initiative backed by Forward Sports, Wazirabad Road, Sialkot.",
    description:
      "Forward Sports Football Club represents the football development program associated with Forward Sports in Adah Sahowala, Wazirabad Road, Sialkot—a major supporter of local Sialkot football and youth academies.",
    address: "Wazirabad Road, Adah Sahowala, Sialkot",
    locationSlug: "wazirabad-road",
    phone: "052-3571800",
    email: "info@forward.pk",
    website: "https://forward.pk",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Forward+Sports+Wazirabad+Road+Sialkot",
    sportSlugs: ["football"],
    facilitySlugs: ["parking", "professional-coaching", "first-aid"],
    isFeatured: false,
  },

  // ========================
  // BADMINTON + MULTI-SPORT PADEL (Apex Arena merged!)
  // ========================
  {
    name: "Falcons Badminton Club",
    slug: "falcons-badminton-club",
    shortDescription:
      "Evening indoor badminton club near China Chowk, Wazirabad Road Noul, Sialkot.",
    description:
      "Falcons Badminton Club operates at China Chowk on Wazirabad Road Noul, Sialkot, welcoming badminton players daily in the evening session from 7:00 PM to 11:30 PM.",
    address: "China Chowk, Wazirabad Road Noul, Sialkot",
    locationSlug: "wazirabad-road",
    phone: "0332 8558579",
    whatsapp: "0332 8558579",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=China+Chowk+Wazirabad+Road+Noul+Sialkot",
    openingHours: {
      Monday: "07:00 PM - 11:30 PM",
      Tuesday: "07:00 PM - 11:30 PM",
      Wednesday: "07:00 PM - 11:30 PM",
      Thursday: "07:00 PM - 11:30 PM",
      Friday: "07:00 PM - 11:30 PM",
      Saturday: "07:00 PM - 11:30 PM",
      Sunday: "07:00 PM - 11:30 PM",
    },
    sportSlugs: ["badminton"],
    facilitySlugs: ["indoor-court", "floodlights", "drinking-water", "parking"],
    isFeatured: false,
  },
  {
    name: "Apex Arena",
    slug: "apex-arena-sialkot",
    shortDescription:
      "Exclusive multi-sport complex on Jammu Road featuring padel courts, badminton, cricket, and table tennis.",
    description:
      "Apex Arena (Apex Sports Arena) is a private multi-sport and fitness facility on Jammu Road, Sialkot, established by the Anwar Khawaja Group. Features modern padel courts, indoor badminton, cricket lanes, table tennis, and walking tracks.",
    address: "Jammu Road, Sialkot",
    locationSlug: "jammu-road",
    phone: "0311 4994270",
    whatsapp: "0311 4994270",
    website: "https://apexarena.pk",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Apex+Arena+Jammu+Road+Sialkot",
    sportSlugs: ["padel", "badminton", "cricket", "table-tennis"],
    facilitySlugs: [
      "indoor-court",
      "floodlights",
      "parking",
      "changing-rooms",
      "cafeteria",
      "seating-area",
      "drinking-water",
    ],
    isFeatured: true,
  },
  {
    name: "Anwar Badminton Club",
    slug: "anwar-badminton-club",
    shortDescription:
      "Badminton club located at Anwar Club Road near Kachehri Road, Sialkot.",
    description:
      "Anwar Badminton Club is a community badminton venue on Anwar Club Road near Kachehri Road in central Sialkot. Call ahead to confirm court booking timings and membership availability.",
    address: "Anwar Club Road, near Kachehri Road, Sialkot",
    locationSlug: "sialkot-city",
    phone: "0300 6132017",
    whatsapp: "0300 6132017",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Anwar+Club+Road+Sialkot",
    sportSlugs: ["badminton"],
    facilitySlugs: ["indoor-court", "parking", "seating-area", "drinking-water"],
    isFeatured: false,
  },
  {
    name: "Sialkot Gymnasium",
    slug: "sialkot-gymnasium",
    shortDescription:
      "Multi-sport indoor gymnasium on Pasrur Road hosting badminton, fitness, and indoor sports.",
    description:
      "Sialkot Gymnasium on Pasrur Road is a multi-sport indoor sports hall used for badminton, table tennis, and general fitness training across Sialkot. Typically open daily during daytime hours (call to verify evening slot schedules).",
    address: "Pasrur Road, Sialkot",
    locationSlug: "pasrur-road",
    phone: "0300 6140955",
    whatsapp: "0300 6140955",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sialkot+Gymnasium+Pasrur+Road+Sialkot",
    openingHours: {
      Monday: "08:00 AM - 05:00 PM",
      Tuesday: "08:00 AM - 05:00 PM",
      Wednesday: "08:00 AM - 05:00 PM",
      Thursday: "08:00 AM - 05:00 PM",
      Friday: "08:00 AM - 05:00 PM",
      Saturday: "08:00 AM - 05:00 PM",
      Sunday: "08:00 AM - 05:00 PM",
    },
    sportSlugs: ["badminton", "fitness-gym", "table-tennis"],
    facilitySlugs: ["indoor-court", "changing-rooms", "parking", "drinking-water"],
    isFeatured: false,
  },
  {
    name: "Chawinda Ground Sports Club",
    slug: "chawinda-ground-sports-club",
    shortDescription:
      "Multi-sport community ground on Quaid-e-Azam / Jahangir Road in Sialkot Cantt.",
    description:
      "Chawinda Ground Sports Club is an established multi-sport ground along Quaid-e-Azam Road / Jahangir Road near the Cantonment Mosque in Sialkot Cantt, hosting football, hockey, and recreational sports activities.",
    address: "Quaid-e-Azam Road (near Jahangir Road), Sialkot Cantt",
    locationSlug: "sialkot-cantt",
    latitude: 32.52185,
    longitude: 74.55266,
    phone: "Not publicly listed",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=32.52185,74.55266",
    sportSlugs: ["badminton", "football", "hockey"],
    facilitySlugs: ["parking", "seating-area"],
    isFeatured: false,
  },

  // ========================
  // VOLLEYBALL (10)
  // ========================
  {
    name: "Abbas Volleyball Club",
    slug: "abbas-volleyball-club",
    shortDescription:
      "PVF-registered Sialkot volleyball club active in regional district matches.",
    description:
      "Abbas Volleyball Club is a Sialkot volleyball club listed in the Pakistan Volleyball Federation directory. The phone number shown connects with the club representative listed by the federation.",
    address: "Sialkot (contact club representative for court location)",
    locationSlug: "sialkot-city",
    phone: "0300 6143941",
    whatsapp: "0300 6143941",
    website: "https://pakistanvolleyball.pk/clubs/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sialkot+Punjab+Pakistan",
    sportSlugs: ["volleyball"],
    facilitySlugs: ["seating-area"],
    isFeatured: false,
  },
  {
    name: "Amanat Volleyball Club",
    slug: "amanat-volleyball-club",
    shortDescription:
      "PVF-affiliated community volleyball club based in Sialkot.",
    description:
      "Amanat Volleyball Club is a Sialkot community volleyball team competing in local Punjab district tournaments. Contact number reflects the club president listed by the Pakistan Volleyball Federation.",
    address: "Sialkot (contact club representative for court location)",
    locationSlug: "sialkot-city",
    phone: "0333 5184232",
    whatsapp: "0333 5184232",
    website: "https://pakistanvolleyball.pk/clubs/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sialkot+Punjab+Pakistan",
    sportSlugs: ["volleyball"],
    facilitySlugs: ["seating-area"],
    isFeatured: false,
  },
  {
    name: "Asad Volleyball Club",
    slug: "asad-volleyball-club",
    shortDescription:
      "Registered Sialkot volleyball club participating in federation competitions.",
    description:
      "Asad Volleyball Club is a local Sialkot volleyball club registered with the Pakistan Volleyball Federation. Reach out to the listed president contact for practice timings and court venue.",
    address: "Sialkot (contact club representative for court location)",
    locationSlug: "sialkot-city",
    phone: "0345 6998892",
    whatsapp: "0345 6998892",
    website: "https://pakistanvolleyball.pk/clubs/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sialkot+Punjab+Pakistan",
    sportSlugs: ["volleyball"],
    facilitySlugs: ["seating-area"],
    isFeatured: false,
  },
  {
    name: "Basra Volleyball Club",
    slug: "basra-volleyball-club",
    shortDescription:
      "Prominent Sialkot volleyball club in Village Malu Chit, 7th km Kingra Road, organizing open tournaments.",
    description:
      "Basra Volleyball Club is located in Village Malu Chit, 7th km Kingra Road, Sialkot. Well known across the district for hosting All-Pakistan open volleyball tournaments and regular competitive matches.",
    address: "Village Malu Chit, 7th km, Kingra Road, Sialkot",
    locationSlug: "sialkot-city",
    phone: "0302 6153300",
    whatsapp: "0302 6153300",
    website: "https://pakistanvolleyball.pk/clubs/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kingra+Road+Malu+Chit+Sialkot",
    sportSlugs: ["volleyball"],
    facilitySlugs: ["floodlights", "parking", "seating-area", "drinking-water"],
    isFeatured: true,
  },
  {
    name: "Nagra Volleyball Club",
    slug: "nagra-volleyball-club",
    shortDescription:
      "Sialkot volleyball club listed in the Pakistan Volleyball Federation club directory.",
    description:
      "Nagra Volleyball Club is an affiliated volleyball club in Sialkot listed under the Pakistan Volleyball Federation directory. Contact the listed club representative for match schedules and ground location.",
    address: "Sialkot (contact club representative for court location)",
    locationSlug: "sialkot-city",
    phone: "0301 3075278",
    whatsapp: "0301 3075278",
    website: "https://pakistanvolleyball.pk/clubs/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sialkot+Punjab+Pakistan",
    sportSlugs: ["volleyball"],
    facilitySlugs: ["seating-area"],
    isFeatured: false,
  },
  {
    name: "Shaheen Volleyball Club",
    slug: "shaheen-volleyball-club",
    shortDescription:
      "Community volleyball club active in Sialkot and Punjab regional tournaments.",
    description:
      "Shaheen Volleyball Club represents Sialkot players in local and inter-district volleyball competitions. Federation-listed contact connects directly with the club representative.",
    address: "Sialkot (contact club representative for court location)",
    locationSlug: "sialkot-city",
    phone: "0332 2339595",
    whatsapp: "0332 2339595",
    website: "https://pakistanvolleyball.pk/clubs/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sialkot+Punjab+Pakistan",
    sportSlugs: ["volleyball"],
    facilitySlugs: ["seating-area"],
    isFeatured: false,
  },
  {
    name: "Sialkot Sports Club",
    slug: "sialkot-sports-club-volleyball",
    shortDescription:
      "Federation-listed Sialkot volleyball sports club competing in district events.",
    description:
      "Sialkot Sports Club is listed in the Pakistan Volleyball Federation's official Sialkot club directory. Contact the listed representative for practice sessions and upcoming fixtures.",
    address: "Sialkot (contact club representative for court location)",
    locationSlug: "sialkot-city",
    phone: "0300 6103646",
    whatsapp: "0300 6103646",
    website: "https://pakistanvolleyball.pk/clubs/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sialkot+Punjab+Pakistan",
    sportSlugs: ["volleyball"],
    facilitySlugs: ["seating-area"],
    isFeatured: false,
  },
  {
    name: "Star Volleyball Club",
    slug: "star-volleyball-club",
    shortDescription:
      "Long-running Sialkot volleyball club near Islamabad Mohalla, affiliated with PVF.",
    description:
      "Star Volleyball Club is an established volleyball club associated with Islamabad Mohalla in Sialkot and listed in the Pakistan Volleyball Federation directory.",
    address: "Islamabad Mohalla area, Sialkot",
    locationSlug: "sialkot-city",
    phone: "0300 8615150",
    whatsapp: "0300 8615150",
    website: "https://pakistanvolleyball.pk/clubs/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Islamabad+Mohalla+Sialkot",
    sportSlugs: ["volleyball"],
    facilitySlugs: ["seating-area"],
    isFeatured: false,
  },
  {
    name: "Tiger Volleyball Club",
    slug: "tiger-volleyball-club",
    shortDescription:
      "PVF-listed volleyball club representing Sialkot in district-level play.",
    description:
      "Tiger Volleyball Club is listed in the Pakistan Volleyball Federation's Sialkot club directory. Call the club representative for court address and training timings.",
    address: "Sialkot (contact club representative for court location)",
    locationSlug: "sialkot-city",
    phone: "0343 6793252",
    whatsapp: "0343 6793252",
    website: "https://pakistanvolleyball.pk/clubs/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sialkot+Punjab+Pakistan",
    sportSlugs: ["volleyball"],
    facilitySlugs: ["seating-area"],
    isFeatured: false,
  },
  {
    name: "Warraich Volleyball Club",
    slug: "warraich-volleyball-club",
    shortDescription:
      "Competitive Sialkot volleyball club featured in regional Punjab challenge matches.",
    description:
      "Warraich Volleyball Club is a well-known Sialkot volleyball club competing frequently in regional challenge matches across Punjab and listed in the PVF directory.",
    address: "Sialkot (contact club representative for court location)",
    locationSlug: "sialkot-city",
    phone: "0342 6828732",
    whatsapp: "0342 6828732",
    website: "https://pakistanvolleyball.pk/clubs/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sialkot+Punjab+Pakistan",
    sportSlugs: ["volleyball"],
    facilitySlugs: ["seating-area"],
    isFeatured: false,
  },

  // ========================
  // PADEL (4 additional; Apex Arena already included above)
  // ========================
  {
    name: "FR Sports Arena",
    slug: "fr-sports-arena",
    shortDescription:
      "24/7 padel, cricket, and futsal arena at Fatima Jinnah Park, Cantt Road opposite Askari 1.",
    description:
      "FR Sports Arena (Futsalrange) is located at Fatima Jinnah Park on Main Cantt Road opposite Askari 1, Sialkot Cantt. Open 24/7 with international-standard padel courts alongside cricket and futsal facilities.",
    address: "Fatima Jinnah Park, Cantt Road, opposite Askari 1, Sialkot Cantt",
    locationSlug: "sialkot-cantt",
    phone: "0331 3333011",
    whatsapp: "0331 3333011",
    website: "https://futsalrange.com",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Fatima+Jinnah+Park+Cantt+Road+Sialkot",
    openingHours: {
      Monday: "Open 24 Hours",
      Tuesday: "Open 24 Hours",
      Wednesday: "Open 24 Hours",
      Thursday: "Open 24 Hours",
      Friday: "Open 24 Hours",
      Saturday: "Open 24 Hours",
      Sunday: "Open 24 Hours",
    },
    sportSlugs: ["padel", "cricket", "football"],
    facilitySlugs: [
      "floodlights",
      "artificial-turf",
      "parking",
      "seating-area",
      "cafeteria",
      "drinking-water",
    ],
    isFeatured: true,
  },
  {
    name: "Padel Square",
    slug: "padel-square-sialkot",
    shortDescription:
      "Dedicated padel club at Diamond City Public Ground offering coaching, memberships, and tournaments.",
    description:
      "Padel Square at Diamond City Public Ground in Sialkot offers dedicated padel courts with hourly night-play bookings, coaching sessions, memberships, and tournament hosting.",
    address: "Diamond City Public Ground, Sialkot",
    locationSlug: "sialkot-city",
    phone: "0314 3032088",
    whatsapp: "0314 3032088",
    website: "https://padelsquare.pk",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Diamond+City+Public+Ground+Sialkot",
    sportSlugs: ["padel"],
    facilitySlugs: [
      "floodlights",
      "professional-coaching",
      "parking",
      "seating-area",
      "drinking-water",
    ],
    isFeatured: false,
  },
  {
    name: "Padel Rim",
    slug: "padel-rim-sialkot",
    shortDescription:
      "Indoor padel venue on Defence Road, Fatehgarh, Sialkot open daily until 4:00 AM.",
    description:
      "Padel Rim is an indoor padel club on Defence Road, Fatehgarh, Sialkot, featuring clean modern padel courts, player lounge seating, and late-night play from 8:00 AM to 4:00 AM.",
    address: "Defence Road, Fatehgarh, Sialkot",
    locationSlug: "defence-road",
    phone: "0325 5535666",
    whatsapp: "0325 5535666",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Padel+Rim+Defence+Road+Fatehgarh+Sialkot",
    openingHours: {
      Monday: "08:00 AM - 04:00 AM",
      Tuesday: "08:00 AM - 04:00 AM",
      Wednesday: "08:00 AM - 04:00 AM",
      Thursday: "08:00 AM - 04:00 AM",
      Friday: "08:00 AM - 04:00 AM",
      Saturday: "08:00 AM - 04:00 AM",
      Sunday: "08:00 AM - 04:00 AM",
    },
    sportSlugs: ["padel"],
    facilitySlugs: [
      "indoor-court",
      "floodlights",
      "parking",
      "seating-area",
      "cafeteria",
      "drinking-water",
    ],
    isFeatured: false,
  },
  {
    name: "GA Sports Arena",
    slug: "ga-sports-arena",
    shortDescription:
      "Multi-recreation sports complex near Kamanwala / Pasrur Road featuring padel and cricket.",
    description:
      "GA Sports Arena near Kamanwala Road / Dewanawala Chowk (Pasrur Road) in Sialkot provides padel courts and multi-sport recreational facilities with afternoon through late-night arena hours.",
    address: "Kamanwala Road, near Galib Road / Dewanawala Chowk, Pasrur Road, Sialkot",
    locationSlug: "pasrur-road",
    phone: "0337 1111118",
    whatsapp: "0337 1111118",
    website: "https://gasportsofficial.com",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=GA+Sports+Arena+Pasrur+Road+Sialkot",
    openingHours: {
      Monday: "04:00 PM - 02:00 AM",
      Tuesday: "04:00 PM - 02:00 AM",
      Wednesday: "04:00 PM - 02:00 AM",
      Thursday: "04:00 PM - 02:00 AM",
      Friday: "04:00 PM - 02:00 AM",
      Saturday: "04:00 PM - 02:00 AM",
      Sunday: "04:00 PM - 02:00 AM",
    },
    sportSlugs: ["padel", "cricket"],
    facilitySlugs: ["floodlights", "parking", "seating-area", "cafeteria", "drinking-water"],
    isFeatured: false,
  },

  // ========================
  // HOCKEY (2)
  // ========================
  {
    name: "Yateem Khana Ground / Hockey Club",
    slug: "yateem-khana-ground-hockey-club",
    shortDescription:
      "Community field hockey ground and club on Daska Road near Pul Aik, Noorabad, Sialkot.",
    description:
      "Yateem Khana Ground / Hockey Club on Daska Road near Pul Aik in Noorabad, Sialkot, hosts regular morning and evening field hockey practice, youth coaching, and local district tournaments.",
    address: "Daska Road, near Pul Aik, Noorabad, Sialkot",
    locationSlug: "daska-road",
    phone: "0310 7268602",
    whatsapp: "0310 7268602",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Pul+Aik+Daska+Road+Noorabad+Sialkot",
    openingHours: {
      Monday: "04:30 AM - 08:00 AM, 05:00 PM - 07:30 PM",
      Tuesday: "04:30 AM - 08:00 AM, 05:00 PM - 07:30 PM",
      Wednesday: "04:30 AM - 08:00 AM, 05:00 PM - 07:30 PM",
      Thursday: "04:30 AM - 08:00 AM, 05:00 PM - 07:30 PM",
      Friday: "04:30 AM - 08:00 AM, 05:00 PM - 07:30 PM",
      Saturday: "04:30 AM - 08:00 AM, 05:00 PM - 07:30 PM",
      Sunday: "04:30 AM - 08:00 AM, 05:00 PM - 07:30 PM",
    },
    sportSlugs: ["hockey"],
    facilitySlugs: ["professional-coaching", "seating-area", "drinking-water"],
    isFeatured: false,
  },
  {
    name: "Crescent Hockey Club",
    slug: "crescent-hockey-club",
    shortDescription:
      "Historic Sialkot field hockey club associated with Sialkot Hockey Stadium and District Hockey Association.",
    description:
      "Crescent Hockey Club is a historic field hockey club in Sialkot recognized for developing national-level players and participating in domestic and international hockey events, operating alongside Sialkot Hockey Stadium and the District Hockey Association.",
    address: "Associated with Nawaz Sharif Hockey Stadium, Pasrur Road, Sialkot",
    locationSlug: "pasrur-road",
    phone: "Not publicly listed",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sialkot+Hockey+Stadium+Pasrur+Road",
    sportSlugs: ["hockey"],
    facilitySlugs: ["professional-coaching", "seating-area"],
    isFeatured: false,
  },

  // ========================
  // SNOOKER & TABLE TENNIS (2)
  // ========================
  {
    name: "Babar Snooker Club & PingPong",
    slug: "babar-snooker-club-and-pingpong",
    shortDescription:
      "24-hour snooker, pool, and table tennis lounge in Lane 5, Sadar Bazar, Saddar Cantt.",
    description:
      "Babar Snooker Club & PingPong is open 24 hours daily at Building 1115, Lane 5, Sadar Bazar in Saddar Cantt, Sialkot, offering full-size snooker tables, pool, and indoor table tennis.",
    address: "Building 1115, Lane 5, Sadar Bazar, Saddar Cantt, Sialkot",
    locationSlug: "sialkot-cantt",
    phone: "0301 6198339",
    whatsapp: "0301 6198339",
    website: "https://babar-snooker-club.business.site",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sadar+Bazar+Saddar+Cantt+Sialkot",
    openingHours: {
      Monday: "Open 24 Hours",
      Tuesday: "Open 24 Hours",
      Wednesday: "Open 24 Hours",
      Thursday: "Open 24 Hours",
      Friday: "Open 24 Hours",
      Saturday: "Open 24 Hours",
      Sunday: "Open 24 Hours",
    },
    sportSlugs: ["snooker", "table-tennis"],
    facilitySlugs: ["indoor-court", "seating-area", "drinking-water"],
    isFeatured: false,
  },
  {
    name: "Legends Snooker Club",
    slug: "legends-snooker-club",
    shortDescription:
      "Snooker lounge on Abdullah Shah Qadri Road, Sialkot with multiple tables, parking, and refreshments.",
    description:
      "Legends Snooker Club is located on Abdullah Shah Qadri Road in Sialkot, equipped with multiple full-size snooker tables, customer parking, and food/refreshment options.",
    address: "Abdullah Shah Qadri Road, Sialkot",
    locationSlug: "sialkot-city",
    phone: "0316 7685511",
    whatsapp: "0316 7685511",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Abdullah+Shah+Qadri+Road+Sialkot",
    sportSlugs: ["snooker"],
    facilitySlugs: ["indoor-court", "parking", "cafeteria", "seating-area"],
    isFeatured: false,
  },

  // ========================
  // TENNIS & SQUASH (1)
  // ========================
  {
    name: "Services Club Sialkot",
    slug: "services-club-sialkot",
    shortDescription:
      "Premier recreational club on Khawaja Safdar Road, Saddar Cantt featuring tennis and squash courts.",
    description:
      "Services Club Sialkot is a premier historic recreational club at 17 Khawaja Safdar Road in Saddar Cantt, Sialkot, offering tennis and squash courts alongside dining and family facilities (membership may be required; open daily 9:00 AM to 10:00 PM).",
    address: "17 Khawaja Safdar Road, Saddar Cantt, Sialkot",
    locationSlug: "sialkot-cantt",
    phone: "0345 5426290",
    whatsapp: "0345 5426290",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=17+Khawaja+Safdar+Road+Saddar+Cantt+Sialkot",
    openingHours: {
      Monday: "09:00 AM - 10:00 PM",
      Tuesday: "09:00 AM - 10:00 PM",
      Wednesday: "09:00 AM - 10:00 PM",
      Thursday: "09:00 AM - 10:00 PM",
      Friday: "09:00 AM - 10:00 PM",
      Saturday: "09:00 AM - 10:00 PM",
      Sunday: "09:00 AM - 10:00 PM",
    },
    sportSlugs: ["tennis", "squash"],
    facilitySlugs: [
      "indoor-court",
      "floodlights",
      "parking",
      "changing-rooms",
      "locker-room",
      "cafeteria",
      "seating-area",
    ],
    isFeatured: true,
  },
];

async function main() {
  console.log(`Importing ${DIRECTORY_CLUBS.length} Sialkot sports clubs from directory...`);

  for (const cat of NEW_CATEGORIES) {
    await prisma.sportCategory.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        icon: cat.icon,
        displayOrder: cat.displayOrder,
      },
      create: cat,
    });
  }

  for (const loc of NEW_LOCATIONS) {
    await prisma.location.upsert({
      where: { slug: loc.slug },
      update: { name: loc.name },
      create: { ...loc, city: "Sialkot" },
    });
  }

  const [allCategories, allLocations, allFacilities] = await Promise.all([
    prisma.sportCategory.findMany(),
    prisma.location.findMany(),
    prisma.facility.findMany(),
  ]);

  const catMap = Object.fromEntries(allCategories.map((c) => [c.slug, c.id]));
  const locMap = Object.fromEntries(allLocations.map((l) => [l.slug, l.id]));
  const facMap = Object.fromEntries(allFacilities.map((f) => [f.slug, f.id]));

  let createdCount = 0;
  let updatedCount = 0;

  for (const club of DIRECTORY_CLUBS) {
    const locationId = locMap[club.locationSlug];
    if (!locationId) {
      throw new Error(`Missing location for slug: ${club.locationSlug}`);
    }

    const sportIds = club.sportSlugs.map((s) => catMap[s]).filter(Boolean);
    const facilityIds = (club.facilitySlugs || []).map((f) => facMap[f]).filter(Boolean);

    const existing = await prisma.club.findUnique({ where: { slug: club.slug } });

    if (existing) {
      await prisma.club.update({
        where: { id: existing.id },
        data: {
          name: club.name,
          shortDescription: club.shortDescription,
          description: club.description,
          address: club.address,
          locationId,
          latitude: club.latitude ?? null,
          longitude: club.longitude ?? null,
          mapUrl: club.mapUrl || null,
          phone: club.phone,
          whatsapp: club.whatsapp || null,
          email: club.email || null,
          website: club.website || null,
          openingHours: club.openingHours || undefined,
          isFeatured: club.isFeatured,
          isDemo: false,
          status: "APPROVED",
          sports: {
            deleteMany: {},
            create: sportIds.map((sportCategoryId) => ({ sportCategoryId })),
          },
          facilities: {
            deleteMany: {},
            create: facilityIds.map((facilityId) => ({ facilityId })),
          },
        },
      });
      updatedCount++;
    } else {
      await prisma.club.create({
        data: {
          name: club.name,
          slug: club.slug,
          shortDescription: club.shortDescription,
          description: club.description,
          address: club.address,
          locationId,
          latitude: club.latitude ?? null,
          longitude: club.longitude ?? null,
          mapUrl: club.mapUrl || null,
          phone: club.phone,
          whatsapp: club.whatsapp || null,
          email: club.email || null,
          website: club.website || null,
          openingHours: club.openingHours || undefined,
          isFeatured: club.isFeatured,
          isDemo: false,
          status: "APPROVED",
          sports: {
            create: sportIds.map((sportCategoryId) => ({ sportCategoryId })),
          },
          facilities: {
            create: facilityIds.map((facilityId) => ({ facilityId })),
          },
        },
      });
      createdCount++;
    }
  }

  const totalApproved = await prisma.club.count({ where: { status: "APPROVED" } });
  const totalReal = await prisma.club.count({ where: { status: "APPROVED", isDemo: false } });
  console.log(
    `Done! Created: ${createdCount}, Updated: ${updatedCount}. Total APPROVED clubs: ${totalApproved} (Real non-demo: ${totalReal}).`
  );
}

main()
  .catch((err) => {
    console.error("Import failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
