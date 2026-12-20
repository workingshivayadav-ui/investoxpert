# InvestoXpert Homepage

A responsive, production-ready frontend implementation of the **InvestoXpert** homepage built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**, adhering closely to the provided Figma design across desktop, tablet, and mobile viewports.

- **Live Demo (Vercel):** [https://investoxpert-virid.vercel.app/](https://investoxpert-virid.vercel.app/)
- **Repository:** [https://github.com/workingshivayadav-ui/investoxpert](https://github.com/workingshivayadav-ui/investoxpert)
- **Design Reference:** [InvestoXpert Final Figma](https://www.figma.com/design/JQF99N8wqdjJP60cE1ZOCs/Investoxpert-Final?node-id=0-1)

---

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router, Turbopack, Cache Components)
- **UI Library:** React `19.3.1`
- **Language:** TypeScript (`^5`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`) + `Poppins` (`300`, `400`, `500`, `600`, `700`) via `next/font/google`
- **Icons & Assets:** `lucide-react`, custom vector SVGs (brand logo, developer logos, journey & core value icons), and optimized WebP imagery

---

## Prerequisites

- **Node.js:** `v18.18+` or `v20+` (tested on `v24.18.0`)
- **npm:** `v9+` (tested on `v11.16.0`)

---

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/workingshivayadav-ui/investoxpert.git
   cd investoxpert
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build and run for production**
   ```bash
   npm run build
   npm run start
   ```

5. **Run ESLint**
   ```bash
   npm run lint
   ```

---

## Implementation Approach

### 1. Component-Driven Architecture
The homepage is organized into single-purpose Server and Client components, custom hooks, and modular modal views backed by centralized TypeScript contracts (`src/types/homepage.ts`) and typed data (`src/data/homepage.ts`):

- **Branded Preloader (`PageLoader.tsx`):** Non-blocking full-screen intro overlay mounted in `src/app/layout.tsx` that animates the authentic InvestoXpert SVG pinwheel and wordmark filling from `0%` to `100%`, respects `prefers-reduced-motion`, and unmounts cleanly once resources settle.
- **Hero & Search Bar (`HeroSection.tsx`):** High-definition (`2160×1536`) desktop backdrop with exact Figma left dark fade, dedicated top family photo band on mobile so faces remain unobstructed, `Buy` / `Rent` / `AI` tabs, property type selector (`Residential`, `Commercial`, `Plots`), search input, and scroll-and-filter integration.
- **Trusted Developers (`TrustedDevelopers.tsx`):** Vector SVG logos for Palm Olympia, M3M, Lodha, DLF, Sobha Realty, Omaxe, and Emaar India.
- **Featured Projects (`FeaturedProjects.tsx`):** Interactive city selector (`Gurgaon`, `All Cities`, `Noida`), category filter pills (`Newest`, `Highest ROI`, `Luxury`, `Ready To Move`, `Under construction`), Increment Score badges, and project detail modals.
- **Explore Market (`ExploreMarkets.tsx`):** 5-city market growth cards (`Gurgaon`, `Noida`, `Pune`, `Mumbai`, `Bangalore`) with horizontal snap-scrolling on mobile/tablet, average price/sq. ft., and city exploration triggers.
- **Market Intelligence (`MarketIntelligence.tsx`) & Past Events (`PastEvents.tsx`):** Desktop editorial grids (`2×2` grid and `4-card` asymmetric row) that adapt into touch-friendly horizontal snap-scroll carousels with shared pagination indicator pills and directional controls on mobile/tablet via `useSnapCarousel` (`src/hooks/useSnapCarousel.ts`) and `CarouselControls` (`CarouselControls.tsx`).
- **Awards & Recognition (`AwardsSection.tsx`) & Consultation Banner (`ConsultationBanner.tsx`):** Industry recognitions and full-bleed consultation CTA.
- **Why InvestoXpert (`WhyInvestoXpert.tsx`) & Our Presence (`OurPresence.tsx`):** 4 trust pillars, 8-city Head Office / Experience Centre cards with Google Maps links and appointment booking, plus a gradient metrics banner.
- **Video Testimonials (`VideoTestimonials.tsx`) & Our Investment Journey (`InvestmentJourney.tsx`):** Interactive testimonial switcher, playlist selector, dark split intro banner, `OUR COMMITMENT. YOUR GROWTH.` header, and a 6-step timeline (`01` to `06`) with extracted Figma SVG icons.
- **What We Stand For (`WhatWeStandFor.tsx`), Dream Home (`DreamHomeSection.tsx`), FAQ (`FaqSection.tsx`), & Footer (`Footer.tsx`):** Overlapping core values card, family connection banner, interactive FAQ accordion, and 4-column footer.
- **Shared State & Modular Modals (`ConsultationProvider.tsx`, `src/components/modals/`):** Cross-section search/city filter context plus separated modal components (`ModalShell.tsx`, `ConsultationModal.tsx`, `ProjectDetailModal.tsx`, `InsightDetailModal.tsx`, `VideoTestimonialModal.tsx`).

### 2. Server-Side Rendering (SSR) & Next.js App Router
This project uses the **Next.js App Router** architecture to combine **React Server Components (RSC)**, **Server-Side Rendering (SSR)**, and **Next.js 16 Cache Components**:

- **Server Components by Default (`src/app/layout.tsx`, `src/app/page.tsx`):**
  - Routes and layouts in the App Router are Server Components by default.
  - `HomePage` (`src/app/page.tsx`) loads homepage data exclusively on the server via `getHomepageData()` (`src/lib/homepage-service.ts`), keeping server data-fetching logic out of the browser JavaScript bundle.
  - Presentational sections with no client-side state (`TrustedDevelopers`, `WhyInvestoXpert`, `InvestmentJourney`, `WhatWeStandFor`) render purely on the server to HTML, improving **First Contentful Paint (FCP)**, **Core Web Vitals**, and **SEO**.
- **Scoped Client Islands (`'use client'`):**
  - Only components that require React state, event handlers, browser animations, or interactive modals (`PageLoader`, `HeroSection`, `FeaturedProjects`, `ExploreMarkets`, `MarketIntelligence`, `AwardsSection`, `ConsultationBanner`, `OurPresence`, `VideoTestimonials`, `PastEvents`, `DreamHomeSection`, `FaqSection`, `Footer`, `CarouselControls`, `ConsultationProvider`, and `modals/*`) opt into client hydration.
  - Wrapping Server Components inside `<ConsultationProvider>` preserves server rendering for those static children—Next.js renders them on the server and slots them into the client provider boundary.
- **Next.js 16 Cache Components & Streaming (`<Suspense>`):**
  - `next.config.ts` enables `cacheComponents: true` and `partialPrefetching: true`.
  - `getHomepageData()` uses the `'use cache'` directive with `cacheLife("hours")`, and `HomePage` wraps `<HomepageContent />` inside `<Suspense>` so the static shell renders immediately while server data streams cleanly.

### 3. Responsive Design Across Devices
The layout adapts smoothly across all screen sizes with zero horizontal overflow:

- **Mobile (`375px+`):** Dedicated top family photo band above crisp white-on-black hero copy, 2-column developer logo grid, horizontal snap-scroll strips with slide indicators & Prev/Next buttons for Explore Market, Market Intelligence, and Past Events, plus a left-railed vertical journey timeline.
- **Tablet (`640px - 1023px`):** 2-column grids for Featured Projects, Presence Centres, and Core Values (with symmetrical quadrant borders), paired with compact horizontal snap-scroll carousels.
- **Laptop & Desktop (`1024px - 1440px+`):** Full `1120px-1160px` editorial grid matching the Figma design—4-column project & presence grids, 5-column market row, 2x2 insights grid & flanking carousel arrows (`xl+`), staggered 2-column zigzag journey timeline (`lg+`), and overlapping Values card.

---

## Project Structure

```text
src/
|-- app/
|   |-- globals.css          # Tailwind v4 theme tokens & base styles
|   |-- layout.tsx           # Root Server Layout with Poppins font, metadata & PageLoader
|   `-- page.tsx             # Server Component entrypoint & Suspense boundary
|-- components/
|   |-- modals/
|   |   |-- ConsultationModal.tsx
|   |   |-- InsightDetailModal.tsx
|   |   |-- ModalShell.tsx
|   |   |-- ProjectDetailModal.tsx
|   |   `-- VideoTestimonialModal.tsx
|   |-- AwardsSection.tsx
|   |-- CarouselControls.tsx
|   |-- ConsultationBanner.tsx
|   |-- ConsultationProvider.tsx
|   |-- DreamHomeSection.tsx
|   |-- ExploreMarkets.tsx
|   |-- FaqSection.tsx
|   |-- FeaturedProjects.tsx
|   |-- Footer.tsx
|   |-- HeroSection.tsx
|   |-- InvestmentJourney.tsx
|   |-- MarketIntelligence.tsx
|   |-- OurPresence.tsx
|   |-- PageLoader.tsx
|   |-- PastEvents.tsx
|   |-- TrustedDevelopers.tsx
|   |-- VideoTestimonials.tsx
|   `-- WhatWeStandFor.tsx
|-- data/
|   `-- homepage.ts          # Typed homepage content matching the Figma design
|-- hooks/
|   `-- useSnapCarousel.ts   # Shared snap-scroll + desktop rotation hook
|-- lib/
|   `-- homepage-service.ts  # Server-side cached data loader ('use cache')
`-- types/
    `-- homepage.ts          # TypeScript interfaces & modal state contracts
public/
|-- icons/                   # Extracted Figma SVG icons for journey & values
|-- images/                  # Optimized WebP photography (including 2160x1536 HD hero-bg)
`-- logos/                   # Extracted SVG brand & developer logos
```

---

## Verification Summary

- `npm run build` — Passed (`Next.js 16.5.3` Turbopack production build & TypeScript check)
- `npm run lint` — Passed (`0` ESLint errors)
- Multi-viewport browser audit (`1440px`, `1024px`, `768px`, `375px`) — `83/83` images and SVG icons loaded with zero horizontal overflow

---

## Vercel Deployment Setup

The application is deployed at **[https://investoxpert-virid.vercel.app/](https://investoxpert-virid.vercel.app/)** and connected to the `main` branch of `workingshivayadav-ui/investoxpert`:

- **Framework Preset:** `Next.js`
- **Root Directory:** `./`
- **Build Command:** `npm run build`
- **Install Command:** `npm install`
- **Node.js Version:** `20.x` or `24.x`
- **Environment Variables:** None required (all structured data and optimized assets under `public/` are self-contained; `metadataBase` and Open Graph tags in `src/app/layout.tsx` point to `https://investoxpert-virid.vercel.app`)
- **Continuous Deployment:** Every push to `main` automatically triggers a fresh Vercel production build and deployment.
