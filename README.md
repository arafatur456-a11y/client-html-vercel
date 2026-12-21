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

Every page exists in Arabic (`/ar/...`, right-to-left) and English (`/en/...`, left-to-right). All pages are
statically generated (42 HTML files). `/` redirects to `/ar`.

| Path (after `/ar` or `/en`) | Page |
| --- | --- |
| `` (home) | Hero from the client's original page, search bar, stats, map, about teaser, 6 layout cards, process, app, testimonials, articles, lead banner, FAQ, booking form |
| `/about` | Wasm story, the Shatt project, all 25 features with their icons, guarantees, stats, process |
| `/projects` | Slider hero (`01 / 04`), summary strip, and the **layouts explorer**: search, status tabs (All / Available / Fully reserved / Sold out), rooms and area filters, Cards / Units / Map views |
| `/projects/[slug]` | One layout (`model-a` … `model-g`, `roof-1` … `roof-4`): floor plan, price, specs, rooms, its units, booking and WhatsApp buttons, similar layouts |
| `/units` | Floor-by-floor status of all 30 units, plus the typical-floor and annex plans |
| `/blog`, `/blog/[slug]` | Article list and full articles |
| `/contact` | Booking form, sales office with map link, FAQ |
| anything else | Localized 404 page inside the site layout |

The navbar and footer live in `app/[lang]/layout.tsx`, so they appear on every page, and every link goes to a real page.
The **EN / ع** switch keeps the same page, query and hash (`/ar/projects?status=available` → `/en/projects?status=available`).

Projects filters are kept in the URL, so a filtered view can be shared or bookmarked:
`?status=available|reserved|sold`, `?type=studio|2br|3br|roof`, `?area=0..3`, `?q=text`, `?view=units|map`.

The booking form accepts a hand-off from other pages: `/contact?model=A`, `/contact?unit=204`, `/contact?tab=1`
(0 = book a visit, 1 = price quote, 2 = talk to sales). Clicking an available unit on any units board opens it this way.

Forms have no backend (same as the original page): they validate the name and Saudi mobile number and
open WhatsApp with a pre-filled message to the sales number.

## Editing content

| What | Where |
| --- | --- |
| Phone, WhatsApp, email, FAL/Wafi licences, social links, app-store links, 360° tour, sold/reserved units | `SITE` in `lib/data.ts` |
| Layouts, prices, areas, rooms, floor plans | `MODELS` in `lib/data.ts` |
| Map pin and landmark coordinates | `PROJECT_COORDS`, `POI` in `lib/data.ts` |
| Photos used anywhere on the page | `IMG` in `lib/data.ts` (swap a path to replace a photo) |
| Testimonials, brand strip, articles (with full text) | `TESTIMONIALS`, `PARTNERS`, `ARTICLES` in `lib/data.ts` |
| The 25 project features and guarantees | `FEATURES`, `GUARANTEES` in `lib/data.ts` |
| All interface text (AR + EN) and the FAQ | `lib/i18n.ts` |
| Colours, spacing, typography | tokens at the top of `app/[lang]/globals.css` |

### Before launch — placeholders to replace

The client's original file did not contain these, so they are clearly marked placeholders:

- `SITE.whatsapp` / `SITE.phone` — currently `966500000000`
- `SITE.email` — empty (row hidden until set)
- `SITE.fal`, `SITE.wafi` — licence numbers
- `SITE.social`, `SITE.appStore`, `SITE.googlePlay` — empty (shown as disabled / "coming soon")
- `TESTIMONIALS` — sample text, visibly labelled "نص توضيحي / Sample text"
- `ARTICLES` — articles written from the project facts; dates are illustrative
- `PROJECT_COORDS` and `POI` coordinates — approximate
- `SITE.sold` / `SITE.reserved` and `SITE.sampleStatus` — sample availability
- Higher-resolution photos: the original renders are 1000 px wide, so the full-bleed hero is slightly soft on large screens

## Deploying to Vercel

Import the repository in Vercel; the framework is detected automatically. Optionally set
`NEXT_PUBLIC_SITE_URL` (e.g. `https://shatt.example.com`) so canonical and Open Graph URLs use your domain.

Map tiles come from `tile.openstreetmap.org`, which is fine for a marketing site's traffic; for heavy traffic,
switch the tile URL in `components/ProjectMap.tsx` to a commercial tile provider.
