# InvestoXpert — Homepage Implementation

A responsive, production-ready implementation of the **InvestoXpert** homepage built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**, faithfully matching the provided Figma design across desktop, tablet, and mobile viewports.

---

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router, Turbopack, Cache Components)
- **Language:** TypeScript (`^5`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`) + Google Font (`Poppins` via `next/font/google`)
- **Icons & Vector Assets:** `lucide-react` + extracted brand & developer SVG logos

---

## Getting Started (Local Setup)

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd investoxpert_project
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

4. **Create a production build & run**
   ```bash
   npm run build
   npm run start
   ```

5. **Run linting**
   ```bash
   npm run lint
   ```

---

## Server-Side Rendering (SSR) & Next.js App Router Architecture

This project demonstrates how the **Next.js App Router** combines **React Server Components (RSC)**, **Server-Side Rendering (SSR)**, and **Partial Prerendering / Cache Components** for fast initial load and minimal client-side JavaScript:

1. **Server Components by Default (`src/app/page.tsx`, `src/app/layout.tsx`)**
   - In the App Router, every component is a **Server Component** unless explicitly marked with `'use client'`.
   - `HomePage` (`src/app/page.tsx`) fetches and assembles structured page data strictly on the server via `getHomepageData()` (`src/lib/homepage-service.ts`). That server data-fetching module never enters the browser bundle.
   - Presentational sections that require no browser state—such as `TrustedDevelopers`, `WhyInvestoXpert`, `InvestmentJourney`, and `WhatWeStandFor`—remain pure **Server Components**. Their HTML is rendered on the server and sent directly in the initial response, improving **First Contentful Paint (FCP)** and **SEO** while keeping zero unnecessary JavaScript out of the client bundle.

2. **Scoped Client Islands (`'use client'`)**
   - Interactive sections are isolated into focused Client Components (`HeroSection`, `FeaturedProjects`, `ExploreMarkets`, `MarketIntelligence`, `VideoTestimonials`, `PastEvents`, `FaqSection`, and `ConsultationProvider`) that hydrate only the interactive controls:
     - **Hero Search Widget:** `Buy` / `Rent` / `AI` tabs, property type selector, and live search query filtering.
     - **Featured Projects:** City dropdown (`Gurgaon`, `All Cities`, `Noida`), category filter pills (`Newest`, `Highest ROI`, `Luxury`, `Ready To Move`, `Under construction`), and project detail modals.
     - **Market Intelligence & Past Events:** Carousel navigation controls and article summary modal.
     - **Video Testimonials:** Featured story switcher, pagination dots, and video preview modal.
     - **FAQ Accordion & Consultation Dialog:** Expand/collapse controls and advisor booking modal.
   - Passing Server Components inside `<ConsultationProvider>` (a Client Component wrapper) preserves server rendering for those child components—Next.js renders the Server Component tree on the server and slots it cleanly into the client boundary.

3. **Next.js 16 Cache Components & Streaming (`<Suspense>`)**
   - `next.config.ts` enables `cacheComponents: true` and `partialPrefetching: true`.
   - `getHomepageData()` uses the `'use cache'` directive with `cacheLife("hours")`, while `HomePage` wraps `<HomepageContent />` in a `<Suspense>` boundary—allowing Next.js to serve a static HTML shell immediately and stream server-rendered content cleanly.

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Tailwind v4 theme tokens & base styles
│   ├── layout.tsx           # Root Server Layout with Poppins font & SEO metadata
│   └── page.tsx             # Server Component entrypoint & Suspense boundary
├── components/
│   ├── AwardsSection.tsx
│   ├── ConsultationBanner.tsx
│   ├── ConsultationProvider.tsx
│   ├── DreamHomeSection.tsx
│   ├── ExploreMarkets.tsx
│   ├── FaqSection.tsx
│   ├── FeaturedProjects.tsx
│   ├── Footer.tsx
│   ├── HeroSection.tsx
│   ├── InvestmentJourney.tsx
│   ├── MarketIntelligence.tsx
│   ├── OurPresence.tsx
│   ├── PastEvents.tsx
│   ├── TrustedDevelopers.tsx
│   ├── VideoTestimonials.tsx
│   └── WhatWeStandFor.tsx
├── data/
│   └── homepage.ts          # Typed content matching the Figma design
├── lib/
│   └── homepage-service.ts  # Server-side cached data loader ('use cache')
└── types/
    └── homepage.ts          # TypeScript interfaces
public/
├── icons/                   # Extracted SVG icons for journey & core values
├── images/                  # Optimized WebP section & card photography
└── logos/                   # Extracted SVG brand & developer logos
```

---

## Responsive Design Breakpoints

- **Mobile (`375px+`):** Single-column stacked layouts, responsive hero typography, stacked search widget, left-aligned vertical journey timeline, and touch-friendly controls with zero horizontal overflow.
- **Tablet (`640px – 1024px`):** 2-column card grids for Featured Projects, Presence Centres, Values, and Events; adaptive spacing and carousel controls.
- **Desktop (`1024px – 1440px+`):** Full 1120px–1160px editorial layout matching the Figma frame—4-column Featured Projects & Presence grids, 5-column Explore Markets row, flanking carousel controls, alternating 6-step timeline, and overlapping Values card.
