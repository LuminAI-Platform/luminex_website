# Luminex Logistics Website

Official web platform for **Luminex Logistics Ltd.** (`https://www.luminex-logistics.com`) — secure document delivery, booking, and Consignment Security Number (CSN) tracking across Ghana.

## Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + `lucide-react`
- **Analytics & SEO:** Google Analytics 4 (`@next/third-parties/google`), dynamic `sitemap.xml` & `robots.txt`, JSON-LD structured data
- **Backend (Optional / Production Persistence):** Supabase PostgREST (`supabase/schema.sql`) + Resend email notifications
- **Hosting & DNS:** Vercel + Cloudflare

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Build production bundle
- `npm run start` — Start production server
- `npm run lint` — Run ESLint

## Environment Variables

See `.env.example` for the full list of variables configured in Vercel:

- `NEXT_PUBLIC_SITE_URL` — Canonical production URL (`https://www.luminex-logistics.com`)
- `NEXT_PUBLIC_GA_ID` — GA4 Measurement ID (`G-XXXXXXXXXX`)
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` — Database persistence for bookings, tracking events, inquiries, and testimonials
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `NOTIFICATION_EMAIL_TO` — Dispatch email notifications
