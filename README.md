# Tri-City Child Development Center website

A distinct, editable **draft** childcare website for **Tri-City Child Development Center**, Newcastle, Oklahoma. Built with React 18, TypeScript, TanStack Router, Vite, and custom CSS. Vercel-compatible.

> **Not an official center-owned website.** The draft needs provider permission and a factual review before public use. No official logo/photos were supplied. The illustrated hero and symbol are original proposed design elements and do not depict the facility.

## Start locally

1. Install Node.js 20 or later.
2. In this folder, open a terminal and run:

   ```bash
   npm install
   npm run dev
   ```

3. Open the local Vite URL shown by the terminal (typically `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

Vite outputs static files in `dist/`. `vercel.json` handles route rewrites for direct links to `/programs`, `/our-center`, `/faqs`, and `/contact`. No server or paid runtime is required.

## Deploy to Vercel

1. Upload/import this repository into Vercel.
2. Framework: **Vite**. Build command: `npm run build`. Output folder: `dist`.
3. Optional: set environment variable `SITE_URL=https://your-verified-domain.example` **to the actual final public URL** to generate `dist/sitemap.xml` and a Sitemap directive in `robots.txt`. Do not use an invented domain.
4. Redeploy after factual changes. Do not assume GitHub changes have deployed until the deployment commit is checked.

## Edit content without redesigning the site

| File | Editable content |
| --- | --- |
| `content/EDIT-ME-business.json` | Identity, contact, location, licensing, source link, hours |
| `content/EDIT-ME-visibility.json` | Publication gates for unverified content |
| `content/EDIT-ME-programs.json` | Verified age ranges and careful descriptions |
| `content/EDIT-ME-faqs.json` | Questions and answers |
| `content/EDIT-ME-theme.css` | Colors and visual tokens |
| `src/styles.css` | Detailed layout, responsive behavior, decorative styling |
| `src/main.tsx` | Page layouts, navigation, rendering |

Business structured data is created from `EDIT-ME-business.json` by the Vite plugin. By design, disputed director and email details are **not present in public pages or metadata**. Visibility flags for these items start `false`; the page template deliberately does not render these fields until a safe content change is implemented and confirmed. Update all relevant public copy before enabling publication. If you edit the default weekday hours in JSON, also adjust the hardcoded open/close strings in `vite.config.ts` to keep JSON-LD consistent; confirm with the business first.

**Important:** Changes to the underlying info must be reflected consistently in page text, FAQs, metadata, and audit. If you change a specific verified assertion, recheck the source and the `content/` files.

## Verified facts and limitations

- Center: Tri-City Child Development Center; state license **K830057687**.
- Address: **13 N Highway 76, Newcastle, OK 73065**.
- Phone: **405-852-2013**.
- State listing: 4-star level, capacity 75, accepts subsidy, year-round, infants to school-age.
- State-posted hours: Mon-Fri **6:00 AM - 6:00 PM**, weekends closed. Other listings differ; call to reconfirm.
- Director name, email, logo, center photographs, curriculum, tuition, transport, and enrollment availability were **not** confirmed for this new website.
- Review the separate audit for historical monitoring findings and discrepancies.

## Quality and access

- Five routes, accessible keyboard-friendly native FAQ accordions, responsive mobile navigation, reduced-motion support, descriptive labels, and original lightweight SVG artwork.
- Mobile navigation closes on route selection.
- CTA links call the actual state-listed phone number; location links open a Maps search; state info opens the state locator.
- No forms claiming to submit, no placeholder success messages, no invented reviews or testimonials, and no third-party center photo assets.
- A `robots.txt` is included; a sitemap is created when `SITE_URL` is configured.

## Audit and sources

Read `audit/TRI-CITY-UNVERIFIED-ITEMS-AUDIT.md` for the complete verified/partially verified/unverified/conflicting matrix, direct source URLs, public content choices, and pre-publication instructions. The PDF version is provided separately.

**Build verification note:** This package was authored in an environment where npm registry DNS was unavailable (`EAI_AGAIN`), so live `npm install` and Vite production compilation could not be confirmed here. Run `npm install && npm run build` in a network-enabled terminal before deploying.
