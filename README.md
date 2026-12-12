# EverAfter — configurable cinematic wedding invitation

A mobile-first Next.js wedding invitation with a separate Save the Date cover, an animated Open Invitation transition, and a story-led main experience. The visual direction follows the supplied reference: dark, atmospheric photography, restrained serif typography, muted gold details and editorial spacing.

## Stack
- Next.js App Router + React + TypeScript
- Tailwind CSS (with a custom responsive design system in `app/globals.css`)
- Framer Motion for the cover transition and section reveals
- Lucide icons

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Configure a wedding
Edit `config/wedding.ts`. The configuration owns:
- Couple names, monogram, biographies and portraits
- Wedding date, display date and calendar copy
- Our-story chapters
- Venue, map URL and event schedule
- Cover, hero, story and venue images
- Theme tokens

Replace the sample Unsplash URLs with the couple's optimized photographs. The design uses CSS background images for the art-directed photo panels; provide appropriately cropped landscape/portrait images and test focal points on mobile.

## Experience structure
```text
app/
  layout.tsx
  page.tsx
  globals.css
components/
  experience/
    InvitationExperience.tsx  # Controls cover -> invitation state
    SaveTheDateCover.tsx      # Opening screen and transition
  sections/
    Hero.tsx
    Couple.tsx
    Story.tsx
    CountdownSection.tsx
    Calendar.tsx              # Downloads an .ics calendar event
    Events.tsx
    Footer.tsx
  ui/
    Reveal.tsx
    SectionHeading.tsx
  Navigation.tsx
config/
  wedding.ts                  # All client content and image references
```

## Responsive and accessibility notes
- Mobile-first layouts with additional small-screen treatment at 360px and below.
- Uses `svh`/`dvh`-aware cover sizing and fluid typography.
- Navigation collapses to a touch-friendly mobile menu.
- Motion respects `prefers-reduced-motion`.
- Interactive controls have accessible labels and touch-sized targets.

## Before production
- Replace demo copy, names, date, venue and all demo imagery.
- Verify timezone and calendar event duration against the real schedule.
- Test on current iOS Safari and Android Chrome at narrow, standard and large viewport sizes.
- Add a real favicon, Open Graph image, privacy information and analytics consent if analytics are used.
- Run `npm run build` and `npm run start` in the deployment environment.
- If adding RSVP later, connect a server-side endpoint/database with validation, rate limiting and spam protection. This version intentionally contains no non-requested RSVP form or gallery.

This is a reusable front-end template, not a multi-tenant CMS. A hosted client platform would additionally need per-wedding routing, validated config schemas, image storage/CDN delivery and server-side guest management.
