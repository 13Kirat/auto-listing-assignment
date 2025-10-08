# Alpha-inspired Car Detail (Next.js, no auth)

A responsive single-page app with:

-   Image carousel (thumbnails, keyboard nav)
-   360° viewer (modal with play/pause and scrubbing)
-   Price/Cost calculator (live breakdown, configurable)
-   Car overview with badges
-   Share/Copy controls

## Tech

-   Next.js App Router
-   Tailwind (via default shadcn styles and tokens)
-   No backend, no auth

## Run locally

1. Install deps: `npm install`
2. Dev server: `npm run dev`
3. Build: `npm run build`
4. Start: `npm start`

## Calculator Formula

Location: `lib/pricing.ts`

Default:
\`\`\`
total = baseFee + (inviteRate _ invites) + (durationRate _ duration)
\`\`\`

Change `defaultPricing` or pass props to `<Calculator />` to adjust rates.

## Structure

-   app/page.tsx: Main page layout
-   components/: Carousel, Viewer360, Calculator, CarOverview, ShareControls
-   lib/pricing.ts: Formula and helpers
-   public/images/: Sample gallery images and 360 frames
