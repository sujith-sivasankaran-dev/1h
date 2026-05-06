# 1H FITNESS — Landing Page PRD

## Problem Statement (original)
> So i want a landing page for a gym. But i want it to be filled with apple like animations throughout the page. For the hero section i want a scroll based girl going a deadlift. it should be smooth i have included the video of a girl doing a deadlift. Any and all other decisions you can take.

User choices given:
- Gym name: **1H FITNESS**
- Main color: **RED**
- Include a functional **Join form** (backend-connected)

## Personas
- Serious lifters / hybrid athletes looking for a premium strength gym
- Prospective members evaluating coaching quality, atmosphere, pricing

## Architecture
- **Frontend**: React 19 + CRA + TailwindCSS + shadcn/ui + framer-motion + lenis + react-fast-marquee
- **Backend**: FastAPI + Motor (Mongo) with `/api/leads` (POST/GET), `/api/status`
- **Smooth scroll**: Lenis mounted at root (`<ReactLenis root>`)
- **Hero scroll-scrub**: Manual rAF loop reading `getBoundingClientRect` on pinned container → spring-smoothed progress → drives `video.currentTime`
- **Media**: Deadlift video served locally (`/media/deadlift.mp4` + `/media/deadlift.webm` fallback for Chromium-headless without H.264)

## Sections implemented
1. Fixed nav (hide on scroll down, reveal on scroll up, glass blur) — `Nav.jsx`
2. Pinned hero (320vh container, sticky h-screen, scroll-scrubbed deadlift video, animated title "FORGE IRON WILL.") — `Hero.jsx`
3. Full-width marquee band — `Marquee.jsx`
4. Four pillars (Strength / Conditioning / Mobility / Hybrid) with alternating large imagery, grayscale→color — `Pillars.jsx`
5. Stats row with scroll-triggered counters — `Stats.jsx`
6. Coaches grid (3 cards) with magnetic hover + grayscale→color — `Coaches.jsx`
7. Pricing (Base / Pro / One-on-One), Pro highlighted with red border — `Pricing.jsx`
8. Testimonials marquee with quote cards — `Testimonials.jsx`
9. Split-screen Join form (name/email/phone/goal/message) → `POST /api/leads` — `JoinForm.jsx`
10. Footer with giant 1H FITNESS brand mark + location/hours/contact/socials — `Footer.jsx`

## Implemented / Dates
- 2026-05-06: Full MVP with all sections, backend `/api/leads` endpoint, lead list endpoint, scroll-scrub hero, Lenis smooth scroll.

## Backlog
- P1: Admin dashboard to view captured leads
- P1: Email notification on new lead (Resend integration)
- P2: Class schedule section (calendar)
- P2: Location embed (map)
- P2: Instagram feed pull
