"use client";

import { useState } from "react";
import { ChevronDown, Search, Sparkles } from "lucide-react";
import type { SearchMode } from "@/types/homepage";
import { useConsultationModal } from "./ConsultationProvider";

interface HeroSectionProps {
  onSearchSubmit?: (query: string, mode: SearchMode, propertyType: string) => void;
}

export function HeroSection({ onSearchSubmit }: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<SearchMode>("Buy");
  const [propertyType, setPropertyType] = useState("Residential");
  const [query, setQuery] = useState("");
  const { openConsultation, setSearchFilter } = useConsultationModal();

  const handleBrowse = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFilter(query.trim());
    if (onSearchSubmit) {
      onSearchSubmit(query, activeTab, propertyType);
    }
    const target = document.getElementById("featured-projects");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative flex w-full flex-col justify-between overflow-hidden bg-black text-white lg:min-h-[min(100svh,900px)]">
      {/* Desktop Hero composite photography with dark left-to-right fade */}
      <div
        className="pointer-events-none absolute inset-0 hidden bg-cover bg-[right_14%] bg-no-repeat lg:block min-[1400px]:bg-[center_14%]"
        style={{ backgroundImage: "url('/images/hero-bg.webp')" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-black/80 via-black/30 to-transparent lg:block min-[1400px]:from-black/55 min-[1400px]:via-black/15"
        aria-hidden="true"
      />

      {/* Top Navigation Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1260px] items-center justify-between px-4 pb-3 pt-5 sm:px-8 sm:pt-7 lg:pb-0 lg:pt-5 min-[1400px]:pt-7">
        <a href="#" aria-label="InvestoXpert Home" className="inline-flex items-center">
          <img
            src="/logos/investoxpert-logo.svg"
            alt="InvestoXpert - Redefining Realty"
            className="h-10 w-auto sm:h-[48px] min-[1400px]:h-[56px]"
          />
        </a>

        <button
          type="button"
          onClick={() => openConsultation("Schedule a Consultation")}
          className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-xs font-medium text-[#111111] shadow-md transition hover:bg-neutral-100 sm:px-7 sm:py-3 sm:text-[14px] min-[1400px]:px-9 min-[1400px]:py-3.5 min-[1400px]:text-[15px]"
        >
          Contact Us
        </button>
      </header>

      {/* Mobile / Tablet Family Photo Band (below navbar, above copy — zero overlap on faces) */}
      <div
        className="pointer-events-none relative h-[250px] w-full shrink-0 sm:h-[310px] lg:hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 bg-cover bg-[72%_18%] bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-bg.webp')" }}
        />
        <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-black to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black via-black/75 to-transparent" />
      </div>

      {/* Main Hero Copy & Search Widget */}
      <div className="relative z-10 mx-auto -mt-5 flex w-full max-w-[1160px] flex-1 flex-col justify-end px-4 pb-10 pt-0 sm:-mt-6 sm:px-6 lg:mt-0 lg:px-6 lg:pb-7 lg:pt-4 min-[1400px]:px-5 min-[1400px]:pb-14 min-[1400px]:pt-12">
        <div className="max-w-[500px] min-[1400px]:max-w-[540px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-white/95 sm:text-base lg:text-[16px] lg:leading-[1.3] min-[1400px]:text-[21px]">
            TRUSTED BY 10,000+ PROPERTY BUYERS
          </p>

          <h1 className="mt-1.5 font-bold tracking-tight text-white lg:mt-1.5">
            <span className="block text-[48px] leading-[1.02] sm:text-[62px] lg:text-[62px] min-[1400px]:text-[86px]">
              India&apos;s
            </span>
            <span className="mt-1 block text-[24px] leading-[1.15] sm:text-[30px] lg:text-[30px] min-[1400px]:text-[40px]">
              <span className="text-[#E51A4B]">#1</span> Real Estate Partner
            </span>
          </h1>

          <p className="mt-4 max-w-[460px] text-[13px] leading-[1.6] text-white/85 sm:mt-4 sm:text-[15px] lg:mt-3 lg:text-[14.5px] lg:leading-[1.6] min-[1400px]:mt-5 min-[1400px]:max-w-[495px] min-[1400px]:text-[17px] min-[1400px]:leading-[1.75]">
            We don&apos;t just help you find a property. From identifying high-potential
            opportunities to supporting you beyond the purchase, InvestoXpert brings the
            expertise needed to help you invest with confidence all across India.
          </p>
        </div>

        {/* Search Widget */}
        <div className="mt-7 w-full max-w-[1120px] sm:mt-8 lg:mt-6 min-[1400px]:mt-12">
          {/* Tabs */}
          <div className="inline-flex overflow-hidden rounded-t-xl backdrop-blur-md">
            {(["Buy", "Rent", "AI"] as const).map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`flex cursor-pointer items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium transition sm:min-w-[132px] sm:py-3 sm:text-[15px] min-[1400px]:min-w-[156px] min-[1400px]:py-4 min-[1400px]:text-[18px] ${
                    isActive
                      ? "bg-white/50 text-white"
                      : "bg-white/15 text-white/90 hover:bg-white/25"
                  }`}
                >
                  <span>{tab}</span>
                  {tab === "AI" && <Sparkles className="h-4 w-4 text-white" />}
                </button>
              );
            })}
          </div>

          {/* White Search Container */}
          <form
            onSubmit={handleBrowse}
            className="flex flex-col gap-3.5 rounded-b-xl rounded-tr-xl bg-white p-4 text-[#111111] shadow-2xl sm:gap-4 sm:p-5 lg:flex-row lg:items-center lg:gap-0 lg:px-7 lg:py-4 min-[1400px]:px-10 min-[1400px]:py-7"
          >
            {/* Property Type Selector */}
            <div className="flex flex-col border-b border-neutral-100 pb-3 lg:w-[195px] lg:border-b-0 lg:border-r lg:border-neutral-200 lg:pb-0 lg:pr-6 min-[1400px]:w-[220px] min-[1400px]:pr-8">
              <label
                htmlFor="hero-property-type"
                className="text-xs font-medium text-[#717171] sm:text-[13px] min-[1400px]:text-base"
              >
                Type
              </label>
              <div className="relative mt-0.5 flex items-center min-[1400px]:mt-1">
                <select
                  id="hero-property-type"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full cursor-pointer appearance-none bg-transparent pr-8 text-base font-medium text-[#111111] outline-none sm:text-[17px] min-[1400px]:text-[22px]"
                >
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Plots">Plots</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 h-5 w-5 text-neutral-700" />
              </div>
            </div>

            {/* Search Location / AI Input */}
            <div className="flex flex-1 flex-col lg:px-7 min-[1400px]:px-8">
              <label
                htmlFor="hero-where-input"
                className="text-xs font-medium text-[#717171] sm:text-[13px] min-[1400px]:text-base"
              >
                Where
              </label>
              <div className="mt-1 flex items-center gap-2.5 border-b border-neutral-100 pb-2 lg:border-none lg:pb-0 min-[1400px]:mt-1.5">
                <Search className="h-4 w-4 shrink-0 text-[#717171] sm:h-5 sm:w-5" />
                <input
                  id="hero-where-input"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    activeTab === "AI"
                      ? "Ask AI: e.g. High ROI 3 BHK in Gurgaon..."
                      : "Search location, project, builder, or ask AI..."
                  }
                  className="w-full min-w-0 bg-transparent text-xs text-[#111111] placeholder:text-[#A4A4A4] outline-none sm:text-[13.5px] min-[1400px]:text-[14px]"
                />
                <Sparkles className="h-4 w-4 shrink-0 text-[#717171]" />
              </div>
            </div>

            {/* CTA Button */}
            <button
              type="submit"
              className="w-full cursor-pointer rounded-lg bg-[#E51A4B] px-7 py-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#c91440] sm:py-3.5 sm:text-[15px] lg:h-[52px] lg:w-[215px] lg:shrink-0 min-[1400px]:h-[72px] min-[1400px]:w-[264px] min-[1400px]:text-lg"
            >
              Browse Properties
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
