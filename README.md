# مشروع شط · وسم العقارية

Landing page for the **Shatt (شط)** residential project by Wasm Real Estate, converted from a single
self-contained HTML file (9.5 MB, all media inlined as base64) into a Next.js App Router site ready
for Vercel. Design, layout, copy and behaviour match the original 1:1 (Arabic, RTL, light/dark).

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- Fonts via `next/font/google` (IBM Plex Sans Arabic, Reem Kufi) — self-hosted at build time
- Plain CSS (`app/globals.css`), carried over verbatim from the original
- The page is fully static (prerendered); interactive parts are small client components

## Scripts

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint
npm run typecheck
```

## Editing content

Almost everything lives in **`lib/data.ts`**:

| What | Key |
| --- | --- |
| Sales WhatsApp number (international format, no `+`) | `SITE.whatsapp` |
| FAL / Wafi licence numbers | `SITE.fal`, `SITE.wafi` |
| Social links (empty = shown as disabled) | `SITE.social` |
| Google Maps link | `SITE.mapUrl` |
| 360° tour link (empty = "book a visit" button) | `SITE.tourUrl` |
| Sold / reserved unit numbers | `SITE.sold`, `SITE.reserved` |
| Hide the "sample status" note once real data is in | `SITE.sampleStatus` |
| Apartment models A–G and roofs R1–R4 (area, price, facade, rooms) | `TYPES`, `ROOFS` |
| Features, guarantees, points of interest, gallery tiles | `FEATURE_GROUPS`, `GUARANTEES`, `POI`, `GALLERY` |

## Structure

```
app/
  layout.tsx        <html lang="ar" dir="rtl">, fonts, metadata
  page.tsx          section order
  globals.css       all styles
components/         one file per section (+ BookingContext for plan/unit → form selection)
lib/data.ts         all project data
public/
  images/brand/     logos, roshan lattice pattern
  images/renders/   building renders
  images/plans/     typical floor, models A–G, roofs
  images/icons/     feature icons, room icons
  images/location-map.jpg
  videos/           two project videos + posters
```

## Deploying to Vercel

Import the repository in Vercel — the framework is detected automatically, no settings needed.
Optionally set `NEXT_PUBLIC_SITE_URL` (e.g. `https://shatt.example.com`) so Open Graph image URLs use
your custom domain; otherwise the Vercel production URL is used.

The booking form does not post to a server: as in the original, it validates the name and Saudi mobile
number and then opens WhatsApp with a pre-filled message to the sales number.
