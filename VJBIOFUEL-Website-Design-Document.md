# VJBIOFUEL — Website Design Document

**Prepared for:** VJBIOFUEL Leadership Team  
**Date:** February 2026  
**Version:** 1.0  

---

## 1. Project Overview

A world-class, premium website for VJBIOFUEL — an oil recycling and sustainable biofuel energy company. The website communicates **industrial innovation**, **environmental responsibility**, and **premium energy branding** through cinematic motion, flowing visual storytelling, and a refined digital experience.

**Live Preview:** [View Website](https://id-preview--716deb4c-c5ca-42aa-8f8a-a03f7f8bb0db.lovable.app)

---

## 2. Creative Concept

**"Liquid Transformation"** — Abstract oil flows move organically across the website, visually connecting sections and symbolizing the journey from **used oil → purification → refined energy**. The experience feels industrial, intelligent, and luxurious — suitable for global investors, energy partners, and industrial clients.

---

## 3. Visual Identity

### Color System

| Token | Dark Theme | Light Theme | Usage |
|-------|-----------|-------------|-------|
| **Background** | Matte Black `#0A0A0A` | Warm Off-White `#F5F0E8` | Page base |
| **Gold / Primary** | Amber `#C8963E` | Deep Bronze `#8B6914` | Brand accent, CTAs, highlights |
| **Eco Green** | `#4CAF50` (sparingly) | `#4D8C4D` | Sustainability section only |
| **Typography** | Warm White `#EDE4D3` | Dark Charcoal `#1E2430` | Readability |
| **Glass Cards** | White at 4% opacity | Black at 3% opacity | Elevated content panels |

### Typography

| Role | Font | Weight | Style |
|------|------|--------|-------|
| **Headings** | Space Grotesk | 300 (Light) | Geometric, modern, generous spacing |
| **Body** | Inter | 300–400 | Clean, breathable, minimal copy |

### Dual Theme Support

The website supports **two complete themes** toggled via the navbar:

- **Dark Industrial** (Default) — Cinematic, premium, investor-ready
- **Light Corporate** — Clean, professional, presentation-friendly

All elements — typography, cards, 3D canvas, particles — adapt seamlessly.

---

## 4. Page Structure & Sections

### 4.1 Navigation Bar
- Fixed position with glassmorphism effect on scroll
- Brand logo: **VJ**BIOFUEL with gold gradient
- Links: Process · Impact · Sustainability · Contact
- Theme toggle (sun/moon icon)
- "Partner With Us" CTA button

### 4.2 Hero Section
- Full-viewport cinematic entrance
- **3D animated oil-flow background** (Three.js shader-driven)
- Floating golden particles for atmospheric depth
- Bold headline: *"Transforming Waste Oil Into Energy"*
- Two CTAs: "Discover Our Process" + "View Impact"
- Animated scroll indicator

### 4.3 Transformation Story
- Scroll-triggered reveal with GSAP animations
- Decorative flowing gold lines across the section
- Core message: *"Dark, contaminated waste enters our systems. Pure, refined energy emerges."*
- Explains the proprietary multi-stage purification process

### 4.4 Process Pipeline
- **4-stage visual pipeline:** Collect → Filter → Refine → Reuse
- Glassmorphism cards with gold accent icons
- Connected by a flowing gold gradient pipeline line (desktop)
- Each stage numbered (01–04) with concise descriptions
- Icons: Droplets, Filter, Fuel, Recycle

### 4.5 Impact Section
- Bold statistical showcase with strong authority
- **Key Metrics:**
  - 120M Litres — waste oil recycled annually
  - 87% — reduction in carbon emissions per litre
  - 2,400+ — industrial collection partners
  - 14 Countries — across three continents
- Gold gradient dividers, minimal text, maximum impact

### 4.6 Sustainability Section
- Subtle eco-green accent shift reinforcing environmental identity
- **Three pillars** presented in glassmorphism cards:
  - **Circular Economy** — waste recovery & clean energy generation
  - **ISO Certified** — ISO 14001 environmental management
  - **Net Zero by 2030** — carbon neutrality commitment
- Green-tinted hover effects (intentionally subtle, not overwhelming)

### 4.7 Footer
- Brand identity and company description
- Company links: About, Careers, Press, Partners
- Contact information: email, phone, location
- Legal links: Privacy, Terms, Cookies
- Gold gradient separator line

---

## 5. Motion & Animation

| Element | Technology | Behavior |
|---------|-----------|----------|
| **Oil Flow Background** | Three.js (WebGL Shaders) | Continuous simplex noise-driven mesh deformation |
| **Floating Particles** | Three.js Points | Slow orbital rotation, golden color |
| **Section Reveals** | GSAP ScrollTrigger | Fade-up with parallax on scroll entry |
| **Pipeline Line** | GSAP ScrollTrigger | Progressive scale reveal synced to scroll |
| **Hero Entrance** | GSAP Timeline | Sequenced: line → headline → subtitle → CTAs |
| **Theme Transition** | CSS Transitions | 500ms ease on all color/background changes |

**Animation Philosophy:** Slow, heavy, and fluid — like oil. No aggressive motion, no bouncing, no spinning cameras.

---

## 6. Technical Architecture

| Layer | Technology |
|-------|-----------|
| **Framework** | React 18 + TypeScript |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS with custom design tokens |
| **3D Graphics** | Three.js via React Three Fiber |
| **Animations** | GSAP + ScrollTrigger |
| **UI Components** | Shadcn/UI (customized) |
| **Icons** | Lucide React |
| **Fonts** | Google Fonts (Space Grotesk + Inter) |

### Performance Considerations
- Three.js canvas limited to 1.5x DPR for GPU efficiency
- 128×128 plane segments (balanced quality vs. performance)
- 200 particles (lightweight atmospheric effect)
- All animations use GPU-accelerated transforms
- Lazy scroll-triggered animations (only activate on viewport entry)

---

## 7. Responsive Design

| Breakpoint | Behavior |
|-----------|----------|
| **Mobile** (< 768px) | Single-column layout, hidden nav links, stacked cards |
| **Tablet** (768–1024px) | 2-column grids, visible navigation |
| **Desktop** (1024px+) | Full 4-column process grid, pipeline line visible, all features active |

---

## 8. SEO & Meta

- **Title:** VJBIOFUEL — Sustainable Oil Recycling & Biofuel Energy
- **Description:** Industrial-grade oil recycling and sustainable biofuel production
- **Open Graph** tags configured for social sharing
- Semantic HTML structure (single H1, proper heading hierarchy)

---

## 9. Future Enhancements (Recommended)

1. **Mobile hamburger menu** with slide-in navigation
2. **Smooth scroll** between sections on nav click
3. **Contact form** with email integration
4. **Case studies / project showcase** section
5. **Video background** option for hero section
6. **Multi-language support** for global markets
7. **Analytics integration** (Google Analytics / Plausible)
8. **Blog / News section** for SEO and thought leadership

---

## 10. Brand Guidelines Summary

- **Tone:** Industrial, confident, refined — never playful or cartoonish
- **Imagery:** Abstract, non-literal fluid textures — no stock photography
- **Spacing:** Generous whitespace, strong visual hierarchy
- **Green Usage:** Sparingly and meaningfully — sustainability only, never decorative
- **Gold Usage:** Primary accent for brand identity, CTAs, and visual flow elements

---

*This document describes Version 1.0 of the VJBIOFUEL website. All design decisions prioritize premium brand perception, investor confidence, and industrial authority.*
