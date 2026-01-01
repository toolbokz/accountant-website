# Good for Business — Accountants & Business Advisors

Premium, conversion-focused single‑page demo website for an Auckland (NZ) accounting firm.

This project is designed as a sales-ready landing page you can pitch to a client: modern, calm, and trustworthy, with clear calls-to-action, strong social proof, and approachable copy written for NZ small businesses.

## What this website is

- A fast, responsive marketing site (single landing page) with anchor navigation.
- A premium visual system (slate neutrals + emerald accent), subtle depth, and gentle motion.
- A practical “demo” contact form UX (no backend required) to show the intended conversion flow.

## Page sections (content + conversion flow)

The homepage is structured to guide visitors from clarity → trust → action:

- **Hero**: clear value proposition, two primary CTAs (book + call), and top-of-page social proof.
- **Services**: concise service cards covering compliance, tax planning, advisory, cloud accounting/Xero, sole trader support, and SMEs/startups.
- **Why choose us**: trust signals and differentiators (proactive support, plain-English advice, NZ-focused expertise).
- **About**: relationship-led positioning and a simple “how we work” approach list.
- **Testimonials**: short quotes and a summary of review rating (e.g., 5.0 stars / 20 Google reviews).
- **Contact**: contact details, embedded Google Map (no API key required), and a form designed to feel realistic.
- **Final CTA band**: high-contrast section to capture late-stage visitors.
- **Footer**: business details and simple closing information.

## Design & UX highlights

- **Professional palette**: neutral slate foundation with emerald accent to feel premium (not harsh black/white).
- **Subtle motion**: reveal-on-scroll transitions that respect `prefers-reduced-motion`.
- **Accessible defaults**: semantic structure, strong focus-visible rings, readable type scale, and responsive layout.
- **Performance-minded**: Next.js App Router, optimized fonts via `next/font`, and minimal client-side code.

## Tech stack

- **Framework**: Next.js (App Router) + TypeScript
- **Styling**: Tailwind CSS v4
- **PostCSS**: `@tailwindcss/postcss` + `autoprefixer`

### Tailwind v4 note

Tailwind v4 is enabled via a single import in `src/app/globals.css`:

```css
@import "tailwindcss";
```

This ensures Tailwind’s theme layer (including colors like emerald/slate) is available.

## Project structure

Key files and folders:

- `src/app/page.tsx` — the landing page (all sections)
- `src/app/layout.tsx` — global layout, metadata, and global body styling
- `src/app/globals.css` — Tailwind entry + global polish
- `src/components/*` — reusable UI pieces (Header, Footer, Button, Section, Reveal, ContactForm, etc.)
- `src/lib/site.ts` — central business details (address, phone, rating, nav anchors)

## Getting started

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Customizing for a real client

- Update business details in `src/lib/site.ts` (name, phone, address, rating, navigation).
- Adjust copy directly in `src/app/page.tsx`.
- The map embed is a simple Google Maps iframe (no API key). Replace the query URL as needed.
- The contact form currently demonstrates UX only; connect it to email/CRM/API when you’re ready.

## Production

```bash
npm run build
npm run start
```
# accountant-website
