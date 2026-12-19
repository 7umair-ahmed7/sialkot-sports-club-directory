# Sialkot Sports Club Directory — Architecture Proposal

> [!NOTE]
> **Status: Updated with your feedback.** Locked to **Next.js (App Router) + JavaScript**, **Supabase** (PostgreSQL, Storage, Auth), **mandatory admin approval**, **demo Sialkot seed data**, and a proposed default sports palette. No application code has been written yet.

---

## 1. Requirements Analysis

### Core Functional Requirements
| Area | Capability |
| :--- | :--- |
| **Sports Categories** | Browse categories (Cricket, Football, Badminton, Tennis, Hockey, Swimming, Gym/Fitness, Martial Arts, Table Tennis, etc.) with club counts. |
| **Club Exploration** | Browse approved clubs with clean cards showing cover image, primary sports, Sialkot area, and quick view action. |
| **Search & Filtering** | Search by club name/keyword and filter by **sport**, **location (area)**, and **facilities**, with sorting and pagination. |
| **Club Profiles** | Dedicated detail page with photo gallery, full description, sports offered, facilities, operating hours, full address, map link, and contact details (phone, WhatsApp, email, website/socials). |
| **Club Registration** | Public form allowing club owners/managers to submit a new club with details, facilities, and photos. |

### Implied Requirements for a Real-World Directory
- **Moderation workflow**: Public submissions should enter a `PENDING` state rather than going live immediately, preventing spam, duplicates, or incomplete listings. A lightweight admin portal approves, rejects, or edits entries.
- **Curated Sialkot locations**: Using a managed list of Sialkot areas (e.g., *Cantt, Model Town, Paris Road, Shahabpura, Rangpura, Kashmiri Mohalla, Defence Road, Sambrial Road, Daska Road, Pasrur Road, Airport Road*) keeps filtering reliable instead of messy free-text addresses.
- **Many-to-many sports & facilities**: Many clubs/academies host multiple sports (e.g., Badminton + Table Tennis) and share facilities (e.g., Floodlights, Coaching, Parking, Indoor Courts, Changing Rooms).
- **Local discovery UX**: Prominent click-to-call and **WhatsApp** contact buttons, plus Google Maps directions links, match how visitors in Pakistan actually reach local clubs.
- **SEO & shareability**: Clean slug-based URLs (`/sports/cricket`, `/clubs/sialkot-cricket-academy`) and URL-synced search filters so pages rank for local searches and can be shared easily.

### Non-Functional Requirements
- **Responsive & mobile-first**: Clean experience across phones, tablets, and desktops.
- **Performance**: Optimized images, server-rendered HTML, and fast load times on mobile networks.
- **Security & data integrity**: Client + server schema validation, image type/size limits, rate limiting & honeypot field on public submissions, protected admin routes.
- **Accessibility**: Semantic HTML, proper contrast, keyboard navigation, and alt text for club images.

### Out of Scope for MVP (Post-Launch Backlog)
- Online court/ground booking & payments
- Public visitor accounts, reviews, and ratings
- Tournament/event calendars
- Club owner self-service dashboards

---

## 2. Recommended Technology Stack

| Layer | Recommendation | Why It Fits |
| :--- | :--- | :--- |
| **Full-Stack Framework** | **Next.js (App Router) + JavaScript** | Unified codebase, built-in SSR/ISR for local SEO, Server Components for fast mobile loads, and easy to maintain with your existing JavaScript skills. |
| **Styling & UI** | **Tailwind CSS + shadcn/ui + Lucide Icons** | Modern, responsive, accessible components (shadcn/ui supports plain JSX via `jsconfig.json`) with zero runtime CSS overhead. |
| **Database** | **PostgreSQL (Supabase)** | Reliable relational database ideal for normalized clubs, categories, locations, facilities, and search indexing—managed in one Supabase project. |
| **ORM** | **Prisma** | Clear schema definition, safe migrations, clean JS query API, and straightforward seed scripts (`prisma/seed.js`). |
| **Validation & Forms** | **React Hook Form + Zod** | One Zod schema validates both the registration form on the client and the API handler on the server—giving strong runtime safety in plain JavaScript. |
| **Image Storage** | **Supabase Storage** | Built into the same Supabase project for storing club cover images and galleries with minimal setup. |
| **Authentication (Admin)** | **Supabase Auth** | Simple, secure login for admin moderation without rolling custom password/session logic. |
| **Maps** | **Google Maps embed / external directions link** | Zero paid Maps API key required for MVP (Leaflet + OpenStreetMap can be added later if you want an interactive map view). |
| **Deployment** | **Vercel** | Native Next.js CI/CD, automatic preview links for PRs, and simple environment variable management. |

> [!TIP]
> **Why JavaScript works great here**: Next.js has first-class support for plain JavaScript (`.js` / `.jsx`). Since you already know JavaScript, skipping TypeScript removes unnecessary friction while **Zod** still protects your forms and API payloads at runtime and **JSDoc** comments can give helpful editor hints where needed.

> [!TIP]
> **Visual Branding (Default Direction)**: Since no custom brand palette is specified, we will start with a clean, light-mode-first athletic palette—deep navy/slate (`#0f172a`) for headings and contrast, crisp white/light-gray surfaces, and emerald green (`#059669`) as the primary sports accent (inspired by turf/pitches and clean energy). All theme colors live in CSS variables so you can rebrand easily later.

---

## 3. Proposed Folder Structure

```text
sialkot-sports-club-directory/
├── prisma/
│   ├── schema.prisma               # Database models, relations, enums, indexes
│   ├── seed.js                     # Sialkot areas, sports, facilities & demo clubs
│   └── migrations/                 # Versioned SQL migrations
├── public/
│   └── images/                     # Static brand assets, category fallback images
├── src/
│   ├── app/
│   │   ├── (public)/               # Public-facing routes (shared navbar & footer)
│   │   │   ├── layout.jsx
│   │   │   ├── page.jsx            # Home page
│   │   │   ├── sports/
│   │   │   │   ├── page.jsx        # All sports categories
│   │   │   │   └── [slug]/page.jsx # Clubs filtered by sport
│   │   │   ├── clubs/
│   │   │   │   ├── page.jsx        # Directory with search & filters
│   │   │   │   └── [slug]/page.jsx # Individual club profile
│   │   │   ├── submit/
│   │   │   │   └── page.jsx        # Club registration form
│   │   │   └── about/
│   │   │       └── page.jsx        # About & contact page
│   │   ├── (admin)/                # Protected admin routes
│   │   │   └── admin/
│   │   │       ├── login/page.jsx
│   │   │       └── page.jsx        # Moderation dashboard (pending/approved/rejected)
│   │   ├── api/
│   │   │   ├── clubs/
│   │   │   │   ├── route.js        # GET (list/filter), POST (submit new club)
│   │   │   │   └── [slug]/route.js # GET (club detail)
│   │   │   ├── categories/route.js # GET sports categories
│   │   │   ├── locations/route.js  # GET Sialkot localities
│   │   │   ├── facilities/route.js # GET facilities list
│   │   │   ├── uploads/route.js    # POST image upload to Supabase Storage
│   │   │   └── admin/
│   │   │       └── clubs/[id]/route.js # PATCH (approve/reject/edit), DELETE
│   │   ├── layout.jsx              # Root layout, fonts, global metadata
│   │   ├── globals.css             # Tailwind + brand theme CSS variables
│   │   ├── not-found.jsx
│   │   ├── sitemap.js              # Dynamic SEO sitemap
│   │   └── robots.js
│   ├── components/
│   │   ├── ui/                     # shadcn/ui primitives (JSX)
│   │   ├── layout/                 # Navbar, Footer, MobileMenu, Breadcrumbs
│   │   ├── home/                   # HeroSearch, FeaturedCategories, FeaturedClubs, SubmitCTA
│   │   ├── clubs/                  # ClubCard, ClubGrid, ClubFilters, ClubGallery, ContactPanel
│   │   ├── categories/             # CategoryCard, CategoryGrid
│   │   ├── forms/                  # ClubRegistrationForm, ImageUploader, HoursPicker
│   │   ├── admin/                  # SubmissionsTable, ModerationDialog, StatusBadge
│   │   └── common/                 # EmptyState, LoadingSkeleton, Pagination, SectionHeader
│   ├── lib/
│   │   ├── db.js                   # Singleton Prisma client
│   │   ├── supabase/               # Supabase browser/server/admin clients
│   │   ├── auth.js                 # Admin session & role helpers
│   │   ├── storage.js              # Supabase Storage upload/delete helpers
│   │   ├── queries/                # Server-side DB query layer (clubs, categories, locations)
│   │   ├── validators/             # Shared Zod schemas (club, query params, moderation)
│   │   ├── constants/              # Sialkot defaults, pagination sizes, status labels
│   │   └── utils.js                # Slugify, class merging, phone/WhatsApp formatting
│   └── middleware.js               # Protects /admin/* routes
├── .env.example                    # Template for required env vars
├── jsconfig.json                   # Path aliases (@/* -> ./src/*)
├── next.config.mjs                 # Image remote patterns (Supabase), config
└── package.json
```

**Why this scales well:**
- UI components never talk directly to Prisma—all queries live in `src/lib/queries/`.
- Route groups `(public)` and `(admin)` cleanly isolate public and admin layouts without polluting URLs.
- Shared Zod schemas in `src/lib/validators/` eliminate drift between form rules and backend checks.

---

## 4. Main Pages & Reusable Components

### Pages
| Route | Access | Purpose |
| :--- | :--- | :--- |
| `/` | Public | Hero with quick search (keyword + sport + area), sports category grid, featured clubs, popular Sialkot areas, and "List Your Club" CTA. |
| `/sports` | Public | Grid of all sports categories with descriptions and live club counts. |
| `/sports/[slug]` | Public | SEO-friendly sport landing page pre-filtered to that sport (e.g., `/sports/football`). |
| `/clubs` | Public | Full directory with search input, sport/location/facility filters, sort selector, and pagination. All filters stay synced with URL query params. |
| `/clubs/[slug]` | Public | Club profile: cover & gallery, overview, sports badges, facility icons, opening hours, address + map link, phone/WhatsApp/email/social links, and related clubs nearby or in the same sport. |
| `/submit` | Public | Structured club registration form with image upload, client/server validation, honeypot spam guard, and a "Submitted for Review" confirmation state. |
| `/about` | Public | Platform overview, how listings are verified, and general contact info. |
| `/admin/login` | Public | Admin authentication page. |
| `/admin` | Admin | Dashboard with Pending / Approved / Rejected tabs, preview modal, approve/reject actions (with optional rejection note), inline edits, and delete controls. |

### Key Reusable Components
- **Navigation & Shell**: `Navbar`, `Footer`, `MobileMenu`, `Breadcrumbs`
- **Discovery**: `SearchBar` (keyword + sport + area), `ClubFilters` (desktop sidebar + mobile filter drawer), `ClubCard`, `ClubGrid`, `CategoryCard`, `Pagination`
- **Profile**: `ClubGallery` (cover + thumbnails + lightbox), `FacilityList`, `OpeningHoursTable`, `ContactPanel` (call, WhatsApp, email, Google Maps directions), `RelatedClubs`
- **Forms**: `ClubRegistrationForm` (multi-section: Basics, Location & Contact, Sports & Facilities, Hours & Media), `ImageUploader` (drag-and-drop, preview, cover selector, size/type validation)
- **Feedback**: `StatusBadge`, `EmptyState`, `LoadingSkeleton`, `Toast` notifications
- **Admin**: `SubmissionsTable`, `ModerationDialog`

---

## 5. Database Structure (PostgreSQL + Prisma)

```mermaid
erDiagram
    SportCategory ||--o{ ClubSport : "categorizes"
    Club ||--o{ ClubSport : "offers"
    Club ||--o{ ClubFacility : "provides"
    Facility ||--o{ ClubFacility : "listed on"
    Location ||--o{ Club : "contains"
    Club ||--o{ ClubImage : "has"
    AdminUser ||--o{ Club : "reviews"

    Club {
        string id PK
        string name
        string slug UK
        string shortDescription
        text description
        string address
        string locationId FK
        float latitude
        float longitude
        string mapUrl
        string phone
        string whatsapp
        string email
        string website
        json socialLinks
        json openingHours
        boolean isFeatured
        enum status "PENDING | APPROVED | REJECTED"
        string rejectionReason
        string submittedByName
        string submittedByEmail
        string submittedByPhone
        datetime reviewedAt
        string reviewedById FK
        datetime createdAt
        datetime updatedAt
    }

    SportCategory {
        string id PK
        string name UK
        string slug UK
        string description
        string icon
        string imageUrl
        int displayOrder
        boolean isActive
    }

    Location {
        string id PK
        string name UK
        string slug UK
        string city "Default: Sialkot"
    }

    Facility {
        string id PK
        string name UK
        string slug UK
        string icon
    }

    ClubSport {
        string clubId PK, FK
        string sportCategoryId PK, FK
    }

    ClubFacility {
        string clubId PK, FK
        string facilityId PK, FK
    }

    ClubImage {
        string id PK
        string clubId FK
        string url
        string altText
        boolean isCover
        int sortOrder
    }

    AdminUser {
        string id PK
        string email UK
        string name
        enum role "ADMIN | EDITOR"
        datetime createdAt
    }
```

### Indexing & Data Integrity Notes
- **Unique slugs** on `Club`, `SportCategory`, `Location`, and `Facility` for clean, SEO-friendly URLs (auto-appending a short suffix on duplicate club names).
- **Composite indexes**:
  - `Club(status, isFeatured, createdAt)` for fast home and directory queries.
  - `Club(locationId, status)` for location filtering.
  - `ClubSport(sportCategoryId, clubId)` and `ClubFacility(facilityId, clubId)` for fast join filtering.
  - PostgreSQL `pg_trgm` or full-text search index on `Club.name` (and optionally `shortDescription`) as the directory grows.
- **Cascading deletes**: Removing a `Club` automatically cleans up its `ClubSport`, `ClubFacility`, and `ClubImage` rows (and triggers storage cleanup for orphaned image files).
- **Submitter contact privacy**: `submittedByEmail` and `submittedByPhone` are **never** returned on public endpoints—only visible in the admin portal.

---

## 6. Frontend & Backend Communication

The app uses a clean hybrid pattern so reads are fast and SEO-friendly, while mutations and interactive actions go through validated API Route Handlers.

```mermaid
sequenceDiagram
    participant Browser as Browser (Client UI)
    participant NextRSC as Next.js Server Components
    participant API as Next.js API Routes
    participant DB as PostgreSQL (Prisma)
    participant Storage as Image Storage

    Note over Browser,DB: Reading Clubs & Filtering (URL-Driven)
    Browser->>NextRSC: GET /clubs?sport=cricket&area=cantt&q=academy
    NextRSC->>DB: queryApprovedClubs(filters)
    DB-->>NextRSC: Club list + total count
    NextRSC-->>Browser: Rendered HTML + hydrated filter controls

    Note over Browser,Storage: Submitting a New Club
    Browser->>API: POST /api/uploads (validate & upload photos)
    API->>Storage: Store image files
    Storage-->>API: Public image URLs
    API-->>Browser: { urls: [...] }
    Browser->>API: POST /api/clubs (form payload + image URLs)
    API->>API: Zod validation + rate limit + honeypot check
    API->>DB: Insert Club (status = PENDING)
    DB-->>API: Created record ID
    API-->>Browser: 201 Created { message: "Pending review" }

    Note over Browser,DB: Admin Approval
    Browser->>API: PATCH /api/admin/clubs/:id { status: "APPROVED" }
    API->>API: Verify admin session
    API->>DB: Update status & reviewedAt
    API->>NextRSC: revalidatePath("/clubs", "/sports", "/")
    API-->>Browser: 200 OK
```

### API Endpoint Summary
| Method & Endpoint | Auth | Purpose |
| :--- | :--- | :--- |
| `GET /api/clubs` | Public | List/search/filter **approved** clubs (`q`, `sport`, `location`, `facility`, `sort`, `page`, `limit`). |
| `GET /api/clubs/[slug]` | Public | Fetch full profile for a single approved club. |
| `POST /api/clubs` | Public | Submit a new club; forces `status = PENDING` regardless of payload. |
| `GET /api/categories` | Public | Return active sports categories with approved club counts. |
| `GET /api/locations` | Public | Return curated Sialkot locations with approved club counts. |
| `GET /api/facilities` | Public | Return available facility options for filters and forms. |
| `POST /api/uploads` | Public (rate-limited) | Validate file type/size and upload club images (or return signed upload URL). |
| `PATCH /api/admin/clubs/[id]` | Admin | Approve, reject (with reason), feature, or edit a club. |
| `DELETE /api/admin/clubs/[id]` | Admin | Remove a club and its associated storage assets. |

### Shared API Contract
All API routes return a consistent JSON shape:
- **Success**: `{ data: ..., meta?: { page, limit, total, totalPages } }`
- **Error**: `{ error: { code, message, fieldErrors? } }` with proper HTTP status codes (`400`, `401`, `403`, `404`, `429`, `500`).

---

## 7. Development Roadmap

```mermaid
flowchart LR
    P1["Phase 1\nFoundation & DB"] --> P2["Phase 2\nPublic Discovery"]
    P2 --> P3["Phase 3\nClub Submission"]
    P3 --> P4["Phase 4\nAdmin Portal"]
    P4 --> P5["Phase 5\nSEO, QA & Polish"]
    P5 --> P6["Phase 6\nDeploy & Launch"]
```

| Phase | Scope & Deliverables | Exit Criteria |
| :--- | :--- | :--- |
| **Phase 1: Foundation & Setup** | Initialize Next.js + JavaScript + Tailwind + shadcn/ui; configure Supabase (PostgreSQL, Storage bucket, Auth) & Prisma; create schema & migrations; seed Sialkot sports, areas, facilities, and clearly marked demo clubs; build base layout (`Navbar`, `Footer`, emerald/navy theme tokens). | App runs locally, DB seeded, responsive layout shell complete. |
| **Phase 2: Core Public Discovery** | Build `/` home page, `/sports`, `/sports/[slug]`, `/clubs` (URL-synced search, sport/area/facility filters, sort, pagination), and `/clubs/[slug]` detail page with gallery, facilities, timings, map link, and WhatsApp/call actions. | Visitors can browse, search, filter, and inspect clubs end-to-end on mobile and desktop. |
| **Phase 3: Club Submission & Uploads** | Implement `/submit` form with React Hook Form + Zod, image uploader with preview & validation, `POST /api/clubs` saving entries as `PENDING`, honeypot & basic rate limiting, and confirmation screen. | New clubs submit reliably with images and are hidden from public listing until approved. |
| **Phase 4: Admin Moderation Portal** | Set up admin authentication and middleware; build `/admin` dashboard (Pending / Approved / Rejected tabs), detail preview, approve/reject/edit/delete endpoints, and automatic cache revalidation. | Approved clubs appear immediately on public pages; rejected clubs stay hidden with reason logged. |
| **Phase 5: Polish, SEO & QA** | Add dynamic page metadata, OpenGraph tags, `sitemap.xml`, `robots.txt`, loading skeletons, error/empty states, accessibility check, and mobile responsiveness QA. | Lighthouse checks strong across mobile/desktop; no broken flows or console errors. |
| **Phase 6: Deployment & Launch** | Provision production DB & storage, configure environment variables on Vercel, run production migrations & seed reference data (real Sialkot categories & areas), and smoke-test live site. | Publicly accessible, verified deployment ready to accept real club submissions. |

### Post-MVP Enhancements (Future Phases)
- Interactive map view of Sialkot clubs (Leaflet + OpenStreetMap)
- User accounts, ratings & reviews
- Featured/promoted club plans
- Sports events, trials & tournament listings
- Club owner dashboard to update their own profile

---

## Confirmed Decisions
1. **Language & Stack**: **Next.js (App Router) + JavaScript** + Tailwind CSS / shadcn/ui + Prisma ORM (single unified repo).
2. **Backend Services**: **Supabase** (PostgreSQL database + Storage for club images + Auth for admin login).
3. **Admin Moderation**: **Required in v1** — all newly submitted clubs enter `PENDING` status and must be approved by an admin before appearing publicly.
4. **Seed Data**: **Yes** — start with clearly marked demo Sialkot clubs alongside real Sialkot sports categories, areas, and facilities.
5. **Visual Branding**: Default clean, light-mode-first **emerald green + deep navy/slate** sports palette using CSS variables so colors can be changed easily later.

Once you approve this updated plan, we will begin **Phase 1: Foundation & Setup**.
