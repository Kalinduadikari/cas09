# CAS.09 — Brand experience & headless storefront

Next.js 16 (App Router, React 19, Turbopack) · TypeScript strict · Tailwind CSS 4 · Motion · Lenis · Shopify Storefront API.
Phase One: a locked, single-screen landing page (no scrolling) plus the commerce, design-system and SEO foundations.

## Run it
```bash
npm install
cp .env.example .env.local      # works with no Shopify values (mock catalogue)
npm run dev                     # http://localhost:3000
npm run typecheck && npm run lint && npm run build && npm start
```

## Connect Shopify
1. Shopify admin → Settings → Apps → Develop apps (or the **Headless** channel) → create a Storefront API token (private).
2. Scopes: `unauthenticated_read_product_listings`, `_product_inventory` (optional), `_product_tags`, `_checkouts`, `_write_checkouts`.
3. Fill `SHOPIFY_STORE_DOMAIN`, `SHOPIFY_STOREFRONT_ACCESS_TOKEN` in `.env.local`; create a collection whose handle matches `SHOPIFY_FEATURED_COLLECTION_HANDLE`.
4. Optional: webhook `products/update` and `collections/update` → `POST /api/revalidate` with header `x-revalidation-secret`.
Checkout, payments, tax and Shop Pay stay on Shopify: the bag's Checkout button goes to `cart.checkoutUrl`. The token is server-only.
Product photos from Shopify replace the technical-flat visuals automatically (used by the bag now, and by the shop pages next).

## Newsletter
The landing's email field posts to a server action (`features/newsletter`). Set `KLAVIYO_COMPANY_ID` + `KLAVIYO_LIST_ID` to go live. Without them it accepts signups in development only and shows "not open yet" in production. Add rate limiting (e.g. Upstash) before launch.

## The 3D mark
`public/models/mark.svg` is the logo traced to vector (potrace). `components/landing/MarkScene.tsx` extrudes it with Three.js into a glossy object: drag or swipe to spin with momentum, arrow keys when focused. Three.js loads only after the page is idle (dynamic import); the flat `mark.png` shows first and is the fallback for no-WebGL, Save-Data and failed loads. To change the logo, re-trace the new artwork to `mark.svg` and replace `mark.png`.

## Where things live
- `public/images/mark.png` — your logo as a transparent ink-on-alpha PNG (swap to change the mark). `app/icon.png`, `app/opengraph-image.jpg` are generated from it.
- `config/navigation.ts` — landing menu (`landingNav`), footer and legal links. Ticker text: `components/layout/AnnouncementBar.tsx`.
- `styles/tokens.css` — palette, spacing, motion tokens. `styles/globals.css` maps them to Tailwind.
- `lib/shopify/` — client, queries, reshape, storefront provider; `mock/` is the clearly separated dev fallback.
- `app/(landing)` — the one-screen homepage. `app/(site)` — scrolling pages with header/footer.
- `app/(site)/[...slug]` — "in preparation" pages for planned routes; add a real folder (e.g. `app/(site)/shop/page.tsx`) and it takes precedence.
- `components/{ui,layout,sections}`, `features/{cart,newsletter}`, `config/`, `constants/`, `types/`, `hooks/`.

## Not included (deliberately)
Three.js/GSAP are not installed: nothing in Phase One needed them. Add via `next/dynamic` when a section earns it.
