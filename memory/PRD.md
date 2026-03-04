# Phyzique Pro GYM — Landing Page PRD

## Problem Statement
Design a cinematic "Phyzique Pro GYM" gym landing page with a dark and aesthetic background, big bold titles, gym instrument animation, a jacked man doing pull-ups in second/third section, clean navbar, and a "Join The Grind" CTA button.

## User Preferences
- Accent color: Electric Blue / Cyan (#00F0FF)
- Font: Bold and Aggressive (Barlow Condensed Black, Manrope body)
- All sections included

## Architecture
- Frontend: React (CRA) + Tailwind CSS
- Animations: framer-motion v12
- Fonts: Google Fonts (Barlow Condensed + Manrope)
- Icons: lucide-react
- No backend required — pure frontend landing page

## Core Requirements (Static)
1. Cinematic dark aesthetic (#050505 background)
2. Electric cyan (#00F0FF) accents
3. Bold Barlow Condensed typography
4. Animated gym equipment (floating dumbbell SVG)
5. Jacked man pull-up showcase section
6. "Join The Grind" CTA button (navbar + hero + pricing)
7. Smooth scroll navigation

## What's Been Implemented (Feb 2026)
- **Navbar**: Sticky glassmorphism navbar with PHYZIQUE PRO logo, nav links, "Join The Grind" CTA. Mobile hamburger menu with AnimatePresence
- **Hero Section**: Full-screen cinematic hero with gym background image, "FORGE YOUR LEGACY" heading (9rem), electric cyan accents, two CTAs, animated stats row, scroll indicator
- **Equipment Section** (Section 2): "ELITE-GRADE IRON PARADISE" — animated floating SVG dumbbell, animated stat counters (5K+ members, 12yrs, 50+ programs, 99% success), 3 facility feature cards with hover animations, grid background
- **Pull-up Showcase** (Section 3): Split layout — jacked athlete pull-up image on left, "MASTER YOUR BODY" copy on right with calisthenics program details, stats grid, bullet points
- **Programs Section**: "CHOOSE YOUR BATTLEGROUND" — Bento grid layout with 4 programs (Powerlifting featured large, HIIT Inferno, Body Recomp, Athletic Edge)
- **Pricing Section**: "INVEST IN YOUR GREATNESS" — 3-tier cards: STARTER $39, PRO $79 (cyan glow + Most Popular badge), ELITE $149. No lock-in contract trust line
- **Testimonials Section**: Dual auto-scrolling marquee rows (6 reviews x2, one forward one reverse)
- **Footer**: Massive ghost "PHYZIQUE" text, brand description, social links, nav links, programs links, contact info, newsletter email signup

## Backlog / Enhancements
- P1: Add testimonials with real photos
- P1: Contact form / booking flow
- P2: Add a program enrollment modal/form
- P2: Member login/signup auth flow
- P3: Video hero background for higher cinematic impact
- P3: Smooth scroll library (Lenis) for premium feel
- P3: "Our Trainers" card section with trainer bios

## Next Tasks
- Connect to backend for newsletter/email signups
- Add actual program enrollment flow with form
- Integrate trainer profiles section
- Add Google Maps/location widget in footer
