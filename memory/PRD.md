# Tareeq Landing Page — PRD

## Original Problem Statement
Design and implement a world-class, emotional landing page for Tareeq — an AI-powered career discovery platform for young people featuring Kai, an AI career companion. Feel: Apple × Duolingo × Headspace × Notion. Premium, calm, hopeful, human. React + Tailwind + Framer Motion (Next.js swapped for CRA with user approval). Pure static landing page, English only.

## User Personas
- Students (15–19) exploring who they're becoming
- Parents seeking a shared language about their child's future
- Teachers/counselors recommending career-discovery tools

## Kai Character
Provided by user: 3D young woman, curly bun, round glasses, gold earrings, white dotted shirt.
Asset: https://customer-assets.emergentagent.com/job_discover-becoming/artifacts/gojztk2z_image.png

## Design System (provided by user, Jun 2026)
- Fonts: Plus Jakarta Sans (body/UI), Fraunces italic variable w/ SOFT 100 + opsz 144 (headline accent words), DM Serif Display italic (assessment question voice)
- Palette: night #08051A, midnight #100A24, dusk #221248, violet #6E48E4, violet-soft #9D7FF0, lilac #C8B6F0, sand #F5EEE6, carbon #14101F, gold #F4C660, blush #F2A8B3, mint #6FE0C0
- Day surfaces: bg #F4EEE3, card #FFFCF6, inset #EFE7DA, ink #2A2118/#5C5142/#675D4E, line rgba(43,36,28,.10)
- Gradients: --night-gradient, --aurora, --grad-warm (95deg #FF3D83→#FF6B3D→#FFA53D, primary CTA + headline emphasis), --gold-gradient, --violet-gradient
- All defined as CSS vars + utility classes in /app/frontend/src/index.css (.font-display, .font-question, .text-grad-warm, .bg-night-gradient, .bg-aurora, .bg-grad-warm, .bg-gold-gradient, .bg-violet-gradient)

## Architecture
- Static React (CRA) frontend only; FastAPI backend unused
- Components: /app/frontend/src/components/landing/ — Nav, Hero, HowItWorks, MeetKai, Journey, Comparison, Features, Screenshots, Testimonials, Faq, FinalCta(+Footer), Shared (FadeIn/Eyebrow/Container)
- Assets in /app/frontend/src/lib/assets.js (all illustration URLs + Kai avatar)

## Implemented (Jun 2026)
- [x] Full 10-section landing page with framer-motion scroll reveals, floating gradient blobs, micro-interactions
- [x] Custom Kai illustration system (gemini nano banana, using user's Kai reference): hero, 3-chapter story cards (discover → strengths → grow with lantern), journey panorama, learning collage
- [x] 3-chapter continuous story illustrations for How-it-works (palette evolves morning lavender → gold-thread dusk → lantern night)
- [x] Interactive Meet Kai chat (4 conversation tabs) on dark night-gradient section
- [x] Journey timeline (Compass ✓ → Deep Dive → Skills Audit → Career Pulse → Future)
- [x] Without/With Tareeq comparison (day-inset vs night card)
- [x] 12-feature grid, 3 phone mockups (dark assessment w/ DM Serif question voice, Compass profile, Kai chat), testimonials masonry, FAQ accordion, night-gradient Final CTA
- [x] Restyled entire page to user's official design system (Jakarta/Fraunces/night-violet-gold)
- [x] SEO meta + OG tags, data-testids everywhere
- [x] Testing agent iteration_1: 100% frontend pass (before restyle); restyle verified via screenshots

## Backlog
- P1: Re-run testing agent after design-system restyle (visual/behavioral regression)
- P1: Waitlist/email capture form (needs backend) if user wants live signups
- P2: Arabic/bilingual version (design system already includes IBM Plex Sans Arabic)
- P2: Real "Watch demo" video modal
- P2: Dark/light theme toggle (system currently uses fixed day + night sections)

## Notes
- CTAs are placeholder anchors (#final-cta / #top) per user choice "pure landing page"
- Testimonial portraits are Unsplash stock; quotes are crafted copy
