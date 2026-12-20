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
    <section className="relative flex min-h-[760px] w-full flex-col justify-between overflow-hidden bg-black text-white lg:min-h-[920px] xl:min-h-[1024px]">
      {/* Hero composite photography with dark left-to-right fade */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-[72%_center] bg-no-repeat sm:bg-[65%_center] lg:bg-center"
        style={{ backgroundImage: "url('/images/hero-bg.webp')" }}
        aria-hidden="true"
      />
      {/* Responsive contrast scrim so text remains legible on tablet & mobile */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/35 sm:bg-gradient-to-r sm:from-black/85 sm:via-black/50 sm:to-transparent lg:from-black/45 lg:via-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/60 to-transparent lg:hidden"
        aria-hidden="true"
      />

      {/* Top Navigation Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1260px] items-center justify-between px-4 pt-6 sm:px-8 sm:pt-7">
        <a href="#" aria-label="InvestoXpert Home" className="inline-flex items-center">
          <img
            src="/logos/investoxpert-logo.svg"
            alt="InvestoXpert - Redefining Realty"
            className="h-11 w-auto sm:h-[58px]"
          />
        </a>

        <button
          type="button"
          onClick={() => openConsultation("Schedule a Consultation")}
          className="cursor-pointer rounded-full bg-white px-6 py-3 text-sm font-medium text-[#111111] shadow-md transition hover:bg-neutral-100 sm:px-9 sm:py-4 sm:text-[15px]"
        >
          Contact Us
        </button>
      </header>

      {/* Main Hero Copy & Search Widget */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-1 flex-col justify-end px-4 pb-14 pt-20 sm:px-6 lg:px-5 lg:pb-24 lg:pt-28">
        <div className="max-w-[540px]">
          <p className="text-xs font-medium uppercase tracking-[0.06em] text-white/95 sm:text-base lg:text-[22px] lg:leading-[1.3]">
            TRUSTED BY 10,000+ PROPERTY BUYERS
          </p>

          <h1 className="mt-2.5 font-bold tracking-tight text-white">
            <span className="block text-[54px] leading-[1.02] sm:text-[74px] lg:text-[92px]">
              India&apos;s
            </span>
            <span className="mt-1 block text-[26px] leading-[1.15] sm:text-[34px] lg:text-[42px]">
              <span className="text-[#E51A4B]">#1</span> Real Estate Partner
            </span>
          </h1>

          <p className="mt-5 max-w-[495px] text-sm leading-[1.7] text-white/90 sm:text-[16px] sm:leading-[1.75] lg:text-[18px]">
            We don&apos;t just help you find a property. From identifying high-potential
            opportunities to supporting you beyond the purchase, InvestoXpert brings the
            expertise needed to help you invest with confidence all across India.
          </p>
        </div>

        {/* Search Widget */}
        <div className="mt-10 w-full max-w-[1120px] lg:mt-16">
          {/* Tabs */}
          <div className="inline-flex overflow-hidden rounded-t-xl backdrop-blur-md">
            {(["Buy", "Rent", "AI"] as const).map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`flex cursor-pointer items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium transition sm:min-w-[156px] sm:py-4 sm:text-[18px] ${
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
            className="flex flex-col gap-4 rounded-b-xl rounded-tr-xl bg-white p-4 text-[#111111] shadow-2xl sm:p-6 lg:flex-row lg:items-center lg:gap-0 lg:px-10 lg:py-8"
          >
            {/* Property Type Selector */}
            <div className="flex flex-col lg:w-[250px] lg:border-r lg:border-neutral-200 lg:pr-8">
              <label
                htmlFor="hero-property-type"
                className="text-sm font-medium text-[#717171] sm:text-base"
              >
                Type
              </label>
              <div className="relative mt-1 flex items-center">
                <select
                  id="hero-property-type"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full cursor-pointer appearance-none bg-transparent pr-8 text-lg font-medium text-[#111111] outline-none sm:text-[22px]"
                >
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Plots">Plots</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 h-5 w-5 text-neutral-700" />
              </div>
            </div>

            {/* Search Location / AI Input */}
            <div className="flex flex-1 flex-col lg:px-10">
              <label
                htmlFor="hero-where-input"
                className="text-sm font-medium text-[#717171] sm:text-base"
              >
                Where
              </label>
              <div className="mt-1.5 flex items-center gap-3 border-b border-neutral-100 pb-1.5 lg:border-none lg:pb-0">
                <Search className="h-5 w-5 shrink-0 text-[#717171]" />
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
                  className="w-full min-w-0 bg-transparent text-sm text-[#111111] placeholder:text-[#A4A4A4] outline-none sm:text-base"
                />
                <Sparkles className="hidden h-4 w-4 shrink-0 text-[#717171] sm:block" />
              </div>
            </div>

            {/* CTA Button */}
            <button
              type="submit"
              className="w-full cursor-pointer rounded-lg bg-[#E51A4B] px-7 py-4 text-base font-medium text-white shadow-sm transition hover:bg-[#c91440] sm:text-lg lg:h-[76px] lg:w-[264px] lg:shrink-0"
            >
              Browse Properties
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
