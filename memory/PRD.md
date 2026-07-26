# PRD — Deepak Bhavsar Portfolio v2

## Problem Statement
Modern, lead-generating personal portfolio positioning Deepak Bhavsar as a Blockchain + GenAI engineer, replacing the basic resume at deepakbhavsar.com. Targets recruiters (full-time) and founders/agencies (freelance).

## Stack
- Frontend: React + TailwindCSS + Framer Motion + Lenis (smooth scroll)
- Backend: FastAPI + MongoDB (Motor)
- Email: Resend (contact form notifications)
- Auth: JWT Bearer (single admin), bcrypt hashing

## Design
"Stark Swiss Editorial" — light bone-white base (#FDFDFD), Electric Cobalt accent (#0047FF), Cabinet Grotesk / Satoshi / JetBrains Mono. Kinetic masked hero, particle network, numbered manifesto chapters, editorial marquee, bento grids, parallax avatar.

## User Personas
- Hiring managers / recruiters (senior Blockchain/GenAI roles)
- Founders / agencies needing freelance smart contracts, RAG, LLM agents, Hyperledger Fabric

## Implemented (2026-07-26)
- Hero with masked reveal, availability badge, dual CTA, particle field, parallax avatar
- About (animated stat counters) + 3 manifesto chapters
- Case Studies (4) with deep-dive dialogs (Problem/Approach/Stack/Impact)
- Services (4) with "Discuss project" CTAs
- Skills bento grid (7 groups + rep block), Selected Projects grid (6)
- Achievements + featured CEO testimonial
- Contact form -> POST /api/contact (stores in DB + sends Resend email), honeypot spam trap
- Resume download (placeholder PDF at /public)
- Blog: list + tag filter + markdown detail pages, 3 seeded posts, SEO meta/robots/sitemap
- Admin: JWT login at /admin, dashboard with post CRUD editor + contact inbox
- Testing: 21/21 backend pytest pass, 100% frontend critical flows

## Backlog / Next
- P1: Real headshot swap, finalize case study copy with Deepak, add GitHub repo links (pending decision)
- P1: Verify Resend sending domain (currently onboarding@resend.dev; add deepakbhavsar.com domain for deliverability)
- P2: Analytics (Plausible/GA), OG image per blog post, dark mode
- P2: More testimonials, rich markdown editor (images/embeds)

## Credentials
See /app/memory/test_credentials.md (admin: deepakbhavsar43@gmail.com / DeepakAdmin@2025)
