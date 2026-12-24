# Sialkot Sports Club Directory

A web-based directory to discover sports clubs, courts, grounds, and coaching academies across Sialkot, Pakistan — built with **Next.js (App Router, JavaScript)**, **Tailwind CSS**, **Prisma**, and **Supabase** (PostgreSQL, Storage, and Auth).

## Features

- **Public Discovery**: Browse sports categories (`/sports`, `/sports/[slug]`), search and filter approved clubs by keyword, Sialkot area, and facilities (`/clubs`), and view detailed profiles (`/clubs/[slug]`) with photo galleries, opening hours, Google Maps directions, and click-to-call / WhatsApp contact actions.
- **Public Club Registration (`/submit`)**: React Hook Form + Zod validation, Supabase Storage photo uploads (`club-images`), honeypot spam guard, IP rate limiting, and mandatory `PENDING` moderation status.
- **Admin Moderation Portal (`/admin`)**: Protected by Supabase Auth + `AdminUser` role checks, featuring Pending/Approved/Rejected tabs, full submission preview, approve/reject with reason, inline editing, featured toggling, and permanent deletion with storage cleanup.
- **SEO & Reliability**: Dynamic `/sitemap.xml` and `/robots.txt`, OpenGraph/Twitter metadata, `SportsActivityLocation` JSON-LD structured data, loading skeletons, and error boundaries.

## Environment Variables

Copy `.env.example` to `.env` and configure:

- `NEXT_PUBLIC_APP_URL` — Public site URL (e.g. `http://localhost:3000` locally or `https://your-domain.vercel.app` in production)
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anonymous public key
- `SUPABASE_SERVICE_ROLE_KEY` — Server-only Supabase service role key (never expose to client)
- `NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET` — Public storage bucket name (`club-images`)
- `DATABASE_URL` — Supabase PostgreSQL pooler connection string (append `?pgbouncer=true` on port `6543`)
- `DIRECT_URL` — Supabase PostgreSQL direct connection string (port `5432`, used by Prisma CLI)

## Local Setup

```bash
npm install
npm run db:push
npm run db:seed
npm run dev
```

In Supabase Dashboard -> **Storage**, ensure a **public** bucket named `club-images` exists (5 MB file limit; `image/jpeg`, `image/png`, `image/webp`).

## Admin User Setup

1. Create an account in **Supabase Dashboard -> Authentication -> Users**.
2. Insert a matching row in the `AdminUser` table (via Supabase Table Editor or `npm run db:studio`) with the exact same `email`, `name`, and `role = ADMIN`.
3. Sign in at `/admin/login`.

## Vercel Production Deployment Checklist

1. Push the repository to GitHub and import it in **Vercel** (Framework Preset: `Next.js`).
2. Add all 7 environment variables above in **Vercel -> Project Settings -> Environment Variables** (setting `NEXT_PUBLIC_APP_URL` to your production URL).
3. Push the Prisma schema to your production database and seed real Sialkot reference categories, areas, and facilities (without demo clubs):
   ```bash
   npx prisma db push
   npm run db:seed:prod
   ```
4. Deploy on Vercel (`npm run build` automatically runs `prisma generate && next build`).
5. Smoke-test the live deployment:
   - `GET /api/health` returns `200` with `database: "connected"`, `supabaseAuth: "configured"`, `supabaseStorage: "configured"`.
   - `/`, `/sports`, `/clubs`, `/submit`, `/sitemap.xml`, and `/robots.txt` load cleanly.
   - Submitting a test club saves as `PENDING` (hidden from `/clubs`), and approving it in `/admin` publishes it immediately.
