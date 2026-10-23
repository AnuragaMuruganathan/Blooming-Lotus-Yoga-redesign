# Blooming Lotus Yoga — Next.js redesign

Organic luxury editorial + frosted glass redesign of blooming-lotus-yoga.com, set entirely in
**Sansation** (the logo typeface) with the original amber `#FCAF44` palette and site assets.

## Run

```bash
npm install
node scripts/fetch-assets.mjs   # re-downloads original images, badges & Sansation Bold
npm run dev                     # http://localhost:3000
npm run build && npm start      # production
```

## Structure

- `src/app/*` — Home, `/yoga-teacher-training`, `/yoga-retreats`, `/meditation-retreats`, `/contact`
- `src/content/*` — all copy, prices, dates, testimonials and FAQs (edit here, not in components)
- `src/components/ui` — Button, Reveal (Framer Motion), Parallax (GSAP ScrollTrigger), Counter, Accordion, LiteYouTube, VideoTile
- `src/components/blocks` — shared sections (PageHero, Testimonials, FAQ, CTA band)
- `src/fonts` — Sansation (freeware by Bernd Montag; ship unmodified with its licence file)

Booking, checkout and Yoga Alliance links point to the live WordPress site. Accommodation tour
videos stream from the existing S3 bucket. The contact form opens a pre-filled WhatsApp chat
(no backend required).
