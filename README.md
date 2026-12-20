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
This project uses the **Next.js App Router (`16.5.3`)** to combine **Server-Side Rendering (SSR)**, **React Server Components (RSC)**, **Streaming (`<Suspense>`)**, and **Next.js 16 Cache Components** so initial page loads are fast, SEO-friendly, and minimally hydrated:

#### How SSR & Rendering Work Here (vs. Traditional Client-Side Rendering)
- In traditional Client-Side Rendering (CSR), the server sends an almost empty HTML shell and the browser has to download, parse, and execute JavaScript before fetching content and painting the UI.
- With **Next.js App Router SSR + React Server Components**, the server pre-renders complete semantic HTML (`Hero`, `Featured Projects`, `Investment Journey`, `FAQs`, `Footer`, and Open Graph metadata from `src/app/layout.tsx`) on the server first. The browser can paint content immediately on first byte while search engine crawlers receive full HTML without waiting for client-side API waterfalls.

#### Request & Rendering Lifecycle
```text
Browser Request (/)
   |
   +--> Next.js Server / Vercel Edge
   |       |-- Executes RootLayout (src/app/layout.tsx) -> fonts & metadata
   |       |-- Streams Suspense shell (src/app/page.tsx)
   |       |-- Awaits getHomepageData() on server ('use cache', cacheLife("hours"))
   |       `-- Renders Server Components + initial HTML for Client Islands
   |
   +--> HTML + RSC Payload Sent to Browser
           |-- Immediate SSR HTML paint + SEO tags (hero copy, listings, FAQs)
           |-- PageLoader animates non-blocking intro & fades cleanly at 100%
           `-- React selectively hydrates ONLY 'use client' interactive islands
```

#### Key Architectural Decisions in This Codebase
- **Server Components by Default (`src/app/layout.tsx`, `src/app/page.tsx`):**
  - Every file under `src/app/` defaults to a Server Component unless marked `'use client'`.
  - `HomepageContent` (`src/app/page.tsx`) is an `async` Server Component that awaits `getHomepageData()` (`src/lib/homepage-service.ts`) directly on the server—so server-only data assembly, caching rules, and raw dataset imports never bloat the browser bundle.
  - Purely presentational sections (`TrustedDevelopers`, `WhyInvestoXpert`, `InvestmentJourney`, `WhatWeStandFor`) have **no `'use client'` directive**, meaning they ship **0 KB of client-side component JavaScript** and never need hydration.
- **Scoped Client Islands & the Provider Composition ("Donut") Pattern:**
  - Interactive UI leaves (`PageLoader`, `HeroSection`, `FeaturedProjects`, `ExploreMarkets`, `MarketIntelligence`, `AwardsSection`, `ConsultationBanner`, `OurPresence`, `VideoTestimonials`, `PastEvents`, `DreamHomeSection`, `FaqSection`, `Footer`, `CarouselControls`, `ConsultationProvider`, and `src/components/modals/*`) opt into `'use client'` only where browser APIs, React state, event listeners, or shared modals are needed.
  - Because `HomepageContent` renders section components inside `<ConsultationProvider>{children}</ConsultationProvider>` on the server, static Server Component children stay server-rendered cleanly inside the client Context provider without turning the whole tree into client JS.
  - `<PageLoader />` renders as a `fixed` visual overlay rather than gating `{children}` behind client state, ensuring full SSR markup is always present in the initial HTML response.
- **Next.js 16 Cache Components, Streaming (`<Suspense>`), & Revalidation:**
  - `next.config.ts` enables `cacheComponents: true` and `partialPrefetching: true`.
  - `getHomepageData()` uses the `'use cache'` directive with `cacheLife("hours")` (`1h` revalidate / `1d` expire window in `next build`), allowing cached server segments to be pre-rendered statically (`○ /` with `X-Nextjs-Prerender: 1`) or streamed dynamically behind `<Suspense>` in `HomePage` without blocking the shell.
  - If backed by a live CMS or PostgreSQL database in production, changing `cacheLife` or adding `revalidateTag(...)` in `homepage-service.ts` enables instant On-Demand ISR without modifying any UI components.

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
