# Penzión TOPKY — Marketing Landing Page

## Original Problem Statement
Modern-elegant, "Luxusná & Úderná" landing page for Penzión TOPKY — a year-round Slovak pension/resort directly on the shore of Počúvadlianske jazero (largest tajch lake) in the Štiavnické vrchy mountains. 32 rooms + 1 maisonette apartment, 71 beds, private beach, wellness (2 Finnish saunas + 2 whirlpools, lakeside sauna), restaurant, 50 m² conference room (40 ppl), recreation vouchers. User wants the official logo featured prominently and the design to feel modern-elegant.

## User Choices (from ask_human)
- **Type**: Landing page + photo gallery
- **Style**: Svetlé prírodné (light natural — cream/beige, forest green, lake blue, warm wood)
- **Languages**: SK (default) + EN + DE with switcher
- **Photos**: Custom photos will be sent later — using high-quality lake/mountain/cabin/sauna/food stock images in the meantime

## Architecture
- **Frontend only** — pure React 19 SPA, no backend persistence required
- React Router (single `/` route)
- Tailwind CSS + custom CSS variables for the natural color palette
- Fonts: Cormorant Garamond (serif headings) + Manrope (body), loaded via Google Fonts
- IntersectionObserver-based `<Reveal>` wrapper for fade-up scroll animations
- LocalStorage (`topky-lang`) for language persistence
- Lucide-react icons

## Implemented Sections
- `Hero` — full-screen lake image, logo, big serif H1, two CTAs, scroll indicator
- `About` — editorial split layout + 4 stats (32 rooms / 71 beds / 365 days / 0 m from lake)
- `Rooms` — 4-card 2×2 grid (single / double / family / maisonette) with pet note
- `Restaurant` — dark forest-green section with food image and menu CTA
- `Wellness` — split beach + sauna world blocks with feature lists
- `Surroundings` — 3 image cards (Hiking & Summer / Winter sports / Culture)
- `Gallery` — masonry CSS-columns grid with lightbox (zoom-to-fullscreen)
- `Business` — conference room (50 m², 40 ppl, smart TV, projector, flipchart)
- `Vouchers` — recreation vouchers band in lake-blue
- `Footer` — logo, address, hours, contacts, management, billing data

## Internationalization
Full SK / EN / DE translations live in `/app/frontend/src/i18n.js`. Language switcher in the header (top-right) opens a small dropdown, persists to localStorage and updates `document.documentElement.lang`.

## Key Files
- `/app/frontend/src/App.js` — root + language state
- `/app/frontend/src/i18n.js` — translations
- `/app/frontend/src/siteData.js` — logo URL, image URLs, contact info
- `/app/frontend/src/components/` — Header, Hero, About, Rooms, Restaurant, Wellness, Surroundings, BusinessVouchers, Gallery, Footer, Reveal

## Test Results
- `iteration_1.json` — 75/75 frontend checks passed (100%); 0 console errors
- Tested: hero, nav smooth scroll, language switcher (SK/EN/DE + persistence on reload), about stats, 4 room cards, restaurant CTA, wellness beach + spa blocks, 3 surroundings cards, gallery + lightbox open/close, business 4 bullets, vouchers, footer (logo, address, hours, both emails, both phones, IČO 41601840), Google Maps link in new tab, mobile menu @375x800

## Prioritized Backlog
### P1 — likely next iteration
- Replace stock photos with user-supplied real photos of the pension, beach, sauna, rooms, food
- Real interactive booking/contact form (currently `Rezervovať pobyt` CTA scrolls to footer with phone/email)
- Drinks menu PDF or modal (currently scrolls to contact)
- SEO: og:image (logo + hero), structured data (LocalBusiness / Hotel JSON-LD)

### P2 — nice-to-have
- Google Maps embed on the contact section
- Testimonials / reviews carousel
- Press / partner logos band
- Weather widget for Počúvadlo lake
- Newsletter signup → email service (Resend/Sendgrid)
- Privacy policy / GDPR cookie banner

### P3 — future
- Online booking calendar with availability
- Multi-currency pricing for international guests
- Blog (cultural tips, hiking guides)

## Build / Run
- Frontend: `yarn start` (auto via supervisor)
- No backend dependency; mongo + fastapi templates remain but are unused
