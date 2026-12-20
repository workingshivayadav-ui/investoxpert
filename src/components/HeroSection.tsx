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
    <section className="relative flex w-full flex-col justify-between overflow-hidden bg-black text-white md:min-h-[780px] lg:min-h-[920px] xl:min-h-[1024px]">
      {/* Tablet / Desktop Full-Bleed Hero composite photography */}
      <div
        className="pointer-events-none absolute inset-0 hidden bg-cover bg-[68%_20%] bg-no-repeat md:block lg:bg-center"
        style={{ backgroundImage: "url('/images/hero-bg.webp')" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-black via-black/70 to-transparent md:block lg:from-black/35 lg:via-transparent"
        aria-hidden="true"
      />

      {/* Top Navigation Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1260px] items-center justify-between px-4 pb-3 pt-5 sm:px-8 sm:pt-7 md:pb-0">
        <a href="#" aria-label="InvestoXpert Home" className="inline-flex items-center">
          <img
            src="/logos/investoxpert-logo.svg"
            alt="InvestoXpert - Redefining Realty"
            className="h-10 w-auto sm:h-[52px] lg:h-[58px]"
          />
        </a>

        <button
          type="button"
          onClick={() => openConsultation("Schedule a Consultation")}
          className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-xs font-medium text-[#111111] shadow-md transition hover:bg-neutral-100 sm:px-8 sm:py-3.5 sm:text-[15px] lg:px-9 lg:py-5 lg:text-[15px]"
        >
          Contact Us
        </button>
      </header>

      {/* Mobile Family Photo Band (< md only — below navbar, above copy with clear headroom) */}
      <div
        className="pointer-events-none relative h-[270px] w-full shrink-0 sm:h-[340px] md:hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 bg-cover bg-[74%_10%] bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-bg.webp')" }}
        />
        <div className="absolute inset-x-0 top-0 h-7 bg-gradient-to-b from-black/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black via-black/70 to-transparent" />
      </div>

      {/* Main Hero Copy & Search Widget */}
      <div className="relative z-10 mx-auto -mt-5 flex w-full max-w-[1160px] flex-1 flex-col justify-end px-4 pb-10 pt-0 sm:-mt-6 sm:px-6 md:mt-0 md:px-6 md:pb-14 md:pt-12 lg:px-5 lg:pb-24 lg:pt-14">
        <div className="max-w-[540px] md:max-w-[370px] lg:max-w-[540px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-white/95 sm:text-base md:text-[14px] lg:text-[22px] lg:leading-[1.3]">
            TRUSTED BY 10,000+ PROPERTY BUYERS
          </p>

          <h1 className="mt-2 font-bold tracking-tight text-white lg:mt-2.5">
            <span className="block text-[48px] leading-[1.02] sm:text-[64px] lg:text-[92px]">
              India&apos;s
            </span>
            <span className="mt-1 block text-[24px] leading-[1.15] sm:text-[30px] md:text-[28px] lg:text-[42px]">
              <span className="text-[#E51A4B]">#1</span> Real Estate Partner
            </span>
          </h1>

          <p className="mt-4 max-w-[495px] text-[13px] leading-[1.65] text-white/90 sm:mt-5 sm:text-[15.5px] md:max-w-[360px] md:text-[14.5px] lg:max-w-[495px] lg:text-[18px] lg:leading-[1.75]">
            We don&apos;t just help you find a property. From identifying high-potential
            opportunities to supporting you beyond the purchase, InvestoXpert brings the
            expertise needed to help you invest with confidence all across India.
          </p>
        </div>

        {/* Search Widget */}
        <div className="mt-7 w-full max-w-[1120px] sm:mt-10 lg:mt-24 xl:mt-28">
          {/* Tabs */}
          <div className="inline-flex divide-x divide-white/15 overflow-hidden rounded-t-xl backdrop-blur-md">
            {(["Buy", "Rent", "AI"] as const).map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`flex cursor-pointer items-center justify-center gap-2 px-6 py-3 text-sm font-medium transition sm:min-w-[140px] sm:py-3.5 sm:text-[17px] lg:min-w-[146px] lg:py-3.5 lg:text-[17px] xl:min-w-[156px] xl:py-4 xl:text-[18px] ${
                    isActive
                      ? "bg-white/45 text-white"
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
            className="flex flex-col gap-3.5 rounded-b-xl rounded-tr-xl bg-white p-4 text-[#111111] shadow-2xl sm:gap-4 sm:p-6 md:flex-row md:items-center md:gap-0 md:px-6 md:py-5 lg:px-10 lg:py-7 xl:py-8"
          >
            {/* Property Type Selector */}
            <div className="flex flex-col border-b border-neutral-100 pb-3 md:w-[170px] md:border-b-0 md:border-r md:border-neutral-200 md:pb-0 md:pr-5 lg:w-[235px] lg:pr-8 xl:w-[250px]">
              <label
                htmlFor="hero-property-type"
                className="text-xs font-medium text-[#717171] sm:text-sm lg:text-[15px] xl:text-base"
              >
                Type
              </label>
              <div className="relative mt-1 inline-flex w-fit items-center md:mt-1.5">
                <select
                  id="hero-property-type"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="cursor-pointer appearance-none bg-transparent pr-7 text-base font-medium text-[#111111] outline-none sm:text-lg lg:text-[20px] xl:text-[22px]"
                >
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Plots">Plots</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 h-5 w-5 text-neutral-700" />
              </div>
            </div>

            {/* Search Location / AI Input */}
            <div className="flex flex-1 flex-col md:px-5 lg:px-9 xl:px-10">
              <label
                htmlFor="hero-where-input"
                className="text-xs font-medium text-[#717171] sm:text-sm lg:text-[15px] xl:text-base"
              >
                Where
              </label>
              <div className="mt-1.5 flex items-center gap-2.5 border-b border-neutral-100 pb-2 md:mt-2 md:border-none md:pb-0">
                <Search className="h-4 w-4 shrink-0 text-[#717171] sm:h-5 sm:w-5" />
                <input
                  id="hero-where-input"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    activeTab === "AI"
                      ? "Ask AI: e.g. High ROI 3 BHK in Gurgaon..."
                      : "Search by location, project, builder, PIN code, or ask AI..."
                  }
                  className="w-full min-w-0 bg-transparent text-xs text-[#111111] placeholder:text-[#A4A4A4] outline-none sm:text-[13px] lg:text-[12.5px] xl:text-[13px]"
                />
                <Sparkles className="h-4 w-4 shrink-0 text-[#717171]" />
              </div>
            </div>

            {/* CTA Button */}
            <button
              type="submit"
              className="w-full cursor-pointer rounded-lg bg-[#E51A4B] px-7 py-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#c91440] sm:py-4 sm:text-base md:h-[58px] md:w-[195px] md:shrink-0 md:px-5 lg:h-[68px] lg:w-[240px] lg:px-7 lg:text-[17px] xl:h-[76px] xl:w-[264px] xl:text-lg"
            >
              Browse Properties
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
