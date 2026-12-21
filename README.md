# مشروع شط · وسم العقارية — Shatt by Wasm Real Estate

Bilingual (Arabic RTL / English LTR) marketing site for the **Shatt** residential project by Wasm Real Estate.
Next.js 16 App Router, fully static, deployable to Vercel with zero configuration.

All project data (models A–G, roofs R1–R4, prices, areas, unit availability, features, guarantees,
location and nearby landmarks) comes from the client's original single-file HTML page.

## Scripts

```bash
npm install
npm run dev        # http://localhost:3000  (redirects to /ar)
npm run build
npm run start
npm run lint
npm run typecheck
```

## Routes

| URL | Page |
| --- | --- |
| `/` | redirects to `/ar` |
| `/ar` | Arabic, right-to-left |
| `/en` | English, left-to-right |

The **EN / ع** switch in the navbar keeps the visitor on the same section (`/ar#faq` → `/en#faq`).

## Page sections (top to bottom)

1. Sticky navbar (transparent over the hero, solid on scroll; burger menu on mobile)
2. Hero slider with key figures and 4 thumbnails (`01 / 04`)
3. Floating search bar → filters the layouts grid
4. Key stats row
5. Interactive map (Leaflet + OpenStreetMap) with project and nearby landmarks
6. About Wasm: image collage, 4 feature cards
7. Layouts grid (apartments A–G, roofs R1–R4) with filter pills, plan modal, and a **unit status board** (`#units`)
8. 4-step ownership process
9. Owners' app promo (store buttons show "coming soon" until links are set)
10. Testimonials carousel + brand strip
11. Latest articles
12. Lead capture banner
13. FAQ accordion
14. Contact card with tabbed booking form
15. Footer with watermark, plus floating WhatsApp button

Forms have no backend (same as the original page): they validate the name and Saudi mobile number and
open WhatsApp with a pre-filled message to the sales number.

## Editing content

| What | Where |
| --- | --- |
| Phone, WhatsApp, email, FAL/Wafi licences, social links, app-store links, 360° tour, sold/reserved units | `SITE` in `lib/data.ts` |
| Layouts, prices, areas, rooms, floor plans | `MODELS` in `lib/data.ts` |
| Map pin and landmark coordinates | `PROJECT_COORDS`, `POI` in `lib/data.ts` |
| Photos used anywhere on the page | `IMG` in `lib/data.ts` (swap a path to replace a photo) |
| Testimonials, brand strip, articles | `TESTIMONIALS`, `PARTNERS`, `ARTICLES` in `lib/data.ts` |
| All interface text (AR + EN) and the FAQ | `lib/i18n.ts` |
| Colours, spacing, typography | tokens at the top of `app/[lang]/globals.css` |

### Before launch — placeholders to replace

The client's original file did not contain these, so they are clearly marked placeholders:

- `SITE.whatsapp` / `SITE.phone` — currently `966500000000`
- `SITE.email` — empty (row hidden until set)
- `SITE.fal`, `SITE.wafi` — licence numbers
- `SITE.social`, `SITE.appStore`, `SITE.googlePlay` — empty (shown as disabled / "coming soon")
- `TESTIMONIALS` — sample text, visibly labelled "نص توضيحي / Sample text"
- `ARTICLES` — short teasers written from the project facts; dates are illustrative and links jump to page sections
- `PROJECT_COORDS` and `POI` coordinates — approximate
- `SITE.sold` / `SITE.reserved` and `SITE.sampleStatus` — sample availability
- Higher-resolution photos: the original renders are 1000 px wide, so the full-bleed hero is slightly soft on large screens

## Deploying to Vercel

Import the repository in Vercel; the framework is detected automatically. Optionally set
`NEXT_PUBLIC_SITE_URL` (e.g. `https://shatt.example.com`) so canonical and Open Graph URLs use your domain.

Map tiles come from `tile.openstreetmap.org`, which is fine for a marketing site's traffic; for heavy traffic,
switch the tile URL in `components/ProjectMap.tsx` to a commercial tile provider.
