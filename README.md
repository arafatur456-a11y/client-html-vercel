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
statically generated (48 HTML files). `/` redirects to `/ar`.

| Path (after `/ar` or `/en`) | Page |
| --- | --- |
| `` (home) | Auto-playing slider hero (`01 / 04` counter, segmented progress bar with slide titles, previous/next arrows; pauses on hover or focus over the controls), stats, map with nearby landmarks, company section, 4-step ownership journey, testimonials, articles, FAQ, booking form |
| `/about` | Wasm story, stats, process |
| `/projects` | The client's original hero (logo, headline, CTAs, facts) with a Shatt card: status, address, key figures, overview. Below it, the company section, the Shatt story, all features and the guarantees (moved from About), then the **project cards**: search, status tabs (All plus only the statuses the projects have, today Under development), unit-type filter, Cards / Map views |
| `/projects/shatt` | The Shatt project: summary strip, the **layouts explorer** (search, status tabs, unit-type and area filters, Cards / Units views; Units shows the floor plans under the board), location with directions and nearby-landmark links |
| `/projects/shatt/[layout]` | One layout (`model-a` … `model-g`, `roof-1` … `roof-4`): floor plan, price, specs, rooms, its units, booking and WhatsApp buttons, similar layouts |
| `/units` | Floor-by-floor status of all 32 units with an All / Available / Pending / Reserved / Sold filter, plus the typical-floor and annex plans |
| `/blog`, `/blog/[slug]` | Article list and full articles |
| `/contact` | Booking form (Book a visit / Request a quote), company office and project site (each with directions), FAQ |
| `/terms` | Terms & Conditions and the Reservation, Cancellation & Refund Policy (the client's text, `lib/legal.ts`) |
| `/privacy` | Privacy Policy and Cookie Policy (the client's text, `lib/legal.ts`) |
| anything else | Localized 404 page inside the site layout |

The navbar and footer live in `app/[lang]/layout.tsx`, so they appear on every page, and every link goes to a real page.
The **EN / ع** switch keeps the same page, query and hash (`/ar/projects?status=available` → `/en/projects?status=available`).

Filters are kept in the URL, so a filtered view can be shared or bookmarked:
- `/projects`: `?status=available|development|sold`, `?type=studio|2br|3br|roof`, `?q=text`, `?view=map`
- `/projects/shatt`: `?status=available|pending|reserved|sold`, `?type=studio|2br|3br|roof`, `?area=0..3`, `?q=text`, `?view=units`

Old layout URLs redirect permanently: `/ar/projects/model-a` → `/ar/projects/shatt/model-a`, and `/ar/models` → `/ar/projects`.

**Header Call / WhatsApp:** each icon opens a small panel listing both numbers (call links with copy buttons, or WhatsApp
links). It closes on an outside click, Escape or a page change. The numbers come from `SITE.phone` and `SITE.whatsapp`.

**Light / dark mode:** the moon/sun button in the header switches theme. Light is the default; the choice is saved in
`localStorage` (`wasm-theme`) and applied before first paint. Dark mode uses deep teal (`#0d3b46`) with warm gold (`#b08944`);
its tokens are the `[data-theme="dark"]` block in `globals.css`.

**Numbers in Arabic:** ranges are written in words (`58 إلى 180`), so right-to-left text never flips them into `180–58`; areas use
`م²`, prices keep `ر.س` after the amount. Phone numbers are isolated in `<bdi dir="ltr">`. Helpers: `range()`, `sqm()`, `money()` in `lib/data.ts`.

The booking form accepts a hand-off from other pages: `/contact?model=A`, `/contact?unit=204`, `/contact?tab=1`
(0 = book a visit, 1 = price quote, 2 = talk to sales). Clicking an available unit on any units board opens it this way.

Forms have no backend (same as the original page): they validate the name and Saudi mobile number and
open WhatsApp with a pre-filled message to the sales number.

## Editing content

| What | Where |
| --- | --- |
| Phone, WhatsApp, email, company office and project addresses with map links, FAL/Wafi licences, social links (incl. Facebook), app-store links, 360° tour, sold/pending units | `SITE` in `lib/data.ts` |
| Projects (cards, project page, map pins) | `PROJECTS` in `lib/data.ts` — real projects only |
| Layouts, prices, areas, rooms, floor plans | `MODELS` in `lib/data.ts` |
| Map pin and landmark coordinates, landmark map links | `PROJECT_COORDS`, `POI` in `lib/data.ts` |
| Photos used anywhere on the page | `IMG` in `lib/data.ts` (swap a path to replace a photo) |
| Testimonials, brand strip, articles (with full text) | `TESTIMONIALS`, `PARTNERS`, `ARTICLES` in `lib/data.ts` |
| The 25 project features and guarantees | `FEATURES`, `GUARANTEES` in `lib/data.ts` |
| All interface text (AR + EN) and the FAQ | `lib/i18n.ts` |
| Colours, spacing, typography | tokens at the top of `app/[lang]/globals.css` |

### Before launch — placeholders to replace

The client's original file did not contain these, so they are clearly marked placeholders:

- `SITE.email` — empty (row hidden until set)
- `SITE.fal`, `SITE.wafi` — licence numbers
- `SITE.social.facebook` — empty (shown as "coming soon"): Facebook usernames can't contain "_", so the `wasm_estate` handle used for X, Instagram, Snapchat and TikTok doesn't work there
- `TESTIMONIALS` — sample text, visibly labelled "نص توضيحي / Sample text"
- `ARTICLES` — articles written from the project facts; dates are illustrative
- `PROJECT_COORDS` and `POI` coordinates — approximate pin positions (every directions link uses the verified Google Maps URL); North Obhur Corniche has no verified link yet and uses a Google Maps search
- Higher-resolution photos: the original renders are 1000 px wide, so the full-bleed hero is slightly soft on large screens

## Deploying to Vercel

Import the repository in Vercel; the framework is detected automatically. Optionally set
`NEXT_PUBLIC_SITE_URL` (e.g. `https://shatt.example.com`) so canonical and Open Graph URLs use your domain.

Map tiles come from `tile.openstreetmap.org`, which is fine for a marketing site's traffic; for heavy traffic,
switch the tile URL in `components/ProjectMap.tsx` to a commercial tile provider.
