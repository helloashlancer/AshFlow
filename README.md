# ASH FLOW — "Beyond the ordinary."

A luxury fashion e-commerce storefront for the fictional brand **ASH FLOW**, built with Next.js (App Router), TypeScript, Tailwind CSS v4, PostgreSQL + Drizzle ORM, and a single lightweight Three.js moment.

> Stack note: the brief preferred React + Vite + React Router. This workspace is a Next.js + Postgres template, so the app uses the Next.js App Router (file-system routing, route-level code-splitting, server-rendered metadata / JSON-LD). Component structure follows the suggested layout.

## Setup

```bash
npm install
# .env must contain DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db
npx drizzle-kit push        # creates newsletter_subscribers, contact_messages, orders
npm run dev                 # http://localhost:3000
npm run build && npm start  # production
```

Optional: `NEXT_PUBLIC_SITE_URL` (canonical URLs, sitemap, JSON-LD).

## Creative direction

- **Palette**: ink `#090909`, ivory `#F3F0E9`, charcoal `#202020`, ash `#A5A29B`, stone `#D5D0C7`; one muted accent (oxide `#9A4A2F`) used only for errors / sold-out.
- **Type**: Cormorant Garamond (display, light, tight) + Inter (UI, wide-tracked uppercase eyebrows).
- **Identity**: custom wordmark + "A" monogram (single stroke with flowing crossbar) in `components/ui/Logo.tsx`.
- **Rhythm**: light → dark → light section transitions; asymmetric editorial layouts (campaign collage, "index" signature pieces) rather than repeated card grids.
- **Interaction language**: sliding-fill buttons, animated underlines, reveal-on-scroll, drawers for bag/menu/search.

## Routes

`/` · `/shop` (supports `?category=`, `?collection=`) · `/new-arrivals` · `/men` · `/women` · `/collections` · `/product/[slug]` · `/search?q=` · `/wishlist` · `/cart` · `/checkout` · `/order-confirmation?ref=` · `/about` · `/contact` · `/account` · `/privacy` · `/shipping-returns` · `/terms` · 404 · plus `/sitemap.xml`, `/robots.txt`, `/api/health`.

## Architecture

```
src/
  app/            routes, metadata, API routes (newsletter, contact, orders)
  components/
    layout/       Header (mega-menu), Shell (cart drawer, search overlay, mobile menu, toast), Footer
    home/         Hero, Sections, FabricStudy (3D loader), FabricCanvas (three.js)
    products/     ProductCard, Catalogue (filters/sort/search), Gallery (zoom), PurchasePanel, QuickView, Rail
    cart/ checkout/ account/ ui/
  data/products.ts   demo catalogue (16 products) — swap for DB/CMS
  lib/store.ts       external store + localStorage (cart, wishlist, orders, demo user, addresses)
  lib/pricing.ts     INR formatting, delivery rules (free ≥ ₹5,000, else ₹149)
  lib/payments.ts    payment-provider interface + demo provider
  db/schema.ts       Drizzle tables
```

State uses a tiny `useSyncExternalStore` store (no context re-render storms); selectors return primitives/stable refs.

## 3D (one signature moment)

`FabricStudy` ("Form Study") — a procedural pleated-silk sheet: one plane (≈16k–65k vertices), one shader, no textures/shadows/post-processing.
- Static campaign photograph renders first; WebGL is code-split and only loaded when the section is within 300 px of the viewport.
- Skipped for `prefers-reduced-motion`, `Save-Data`, and ≤2-core devices; falls back to the photo on any WebGL failure or context loss.
- Render loop runs only while visible, tab visible and not user-paused (accessible Pause control); DPR capped (1.25 touch / 1.75 desktop); 30/50 fps cap; all resources disposed on unmount.
- The hero uses only CSS-variable pointer parallax (transform only, rAF-throttled, disabled on touch / reduced motion).

## Checkout & payments

Multi-step: Contact → Delivery → Review → Payment → Confirmation. Validates email, Indian mobile (`[6-9]\d{9}`), PIN (6 digits), state etc. UPI / Card / Net banking / COD (≤ ₹25,000) are *method choices only* — **no card or UPI credentials are ever collected**.

`POST /api/orders` re-prices every line from the server catalogue, checks size/colour/stock, computes delivery, stores the order (`payment_status = demo-not-charged`) and returns a demo reference (`AF-XXXXXXXX`).

To go live with **Razorpay**: implement `PaymentProvider` in `lib/payments.ts` (create a Razorpay Order server-side with the total from `computeTotals`), open Razorpay Checkout on the client with the returned order id, verify the signature + add a webhook route to mark orders `paid`, and decrement stock transactionally.

## Backend notes / known limitations

- **Auth is a local demo** (profile in `localStorage`; password is discarded). Needs a real provider (Auth.js, Clerk, etc.) and server-side order history.
- Cart, wishlist, saved addresses and order history are per-browser (`localStorage`). Order summaries on the confirmation page come from the device that placed the order.
- Stock is a static number in the demo catalogue; there is no inventory decrement.
- Newsletter and contact messages are stored in Postgres; no email is actually sent.
- Legal pages are template text and need legal review.
- Social links point to platform home pages (the brand is fictional).

## Asset manifest

| File | Source |
| --- | --- |
| `public/images/hero.jpg`, `campaign.jpg`, `essentials.jpg`, `afterhours.jpg`, `story.jpg`, `signature.jpg` | AI-generated original still-life / campaign imagery (inspired by the supplied references, not copies). Signature/product shots show garments only, no faces. |
| `public/images/p/*.jpg` (34 files) | Pexels (free licence) photography, downloaded locally at 900×1200: IDs 36700228, 36700232, 7665788, 7326620, 5156491, 5191435, 18031039, 18532851, 8946961, 14241847, 19731501, 16754028, 7479818, 7479813, 16982868, 20596921, 14447677, 16982863, 16982942, 31400265, 12156297, 30887099, 10077946, 19259008, 8502484, 15059374, 28028348, 9595071, 32119926, 20837189, 10077947, 18919292, 36611867, 18541463. |

Stock photography shows styled models rather than the exact garments named in the catalogue; replace with ASH FLOW's own product photography when available (`data/products.ts` → `images`). Images are served through `next/image` (AVIF/WebP, responsive `sizes`, lazy below the fold, hero `priority`), and `SafeImage` swaps in an on-brand placeholder if any image fails.

## Testing performed

- `next typegen`, `tsc --noEmit` and `next build` pass; all 40 routes generate.
- Smoke-tested every route over HTTP against the production server (200s; unknown product → 404).
- API tests: newsletter (valid/invalid email), order creation (server-side pricing; sold-out product rejected), rows verified in Postgres.
- **Not done in this environment**: Lighthouse/Core Web Vitals measurements and real-device viewport screenshots (no browser available). Layouts were built mobile-first with 320 px constraints in mind (fluid `clamp()` type, `min-h-11` touch targets, no fixed widths), but should be verified on devices — run `npx lighthouse http://localhost:3000 --view` on a production build to get real scores.
