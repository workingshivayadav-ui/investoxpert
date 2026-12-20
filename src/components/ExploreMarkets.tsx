"use client";

import { ArrowRight } from "lucide-react";
import type { MarketCity } from "@/types/homepage";
import { useConsultationModal } from "./ConsultationProvider";

interface ExploreMarketsProps {
  cities: MarketCity[];
}

export function ExploreMarkets({ cities }: ExploreMarketsProps) {
  const { setActiveCityFilter, setSearchFilter, openConsultation } = useConsultationModal();

  const handleExploreCity = (cityName: string) => {
    if (cityName === "Gurgaon" || cityName === "Noida") {
      setSearchFilter("");
      setActiveCityFilter(cityName);
      const el = document.getElementById("featured-projects");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      openConsultation(`Explore ${cityName} Market Opportunities`, cityName);
    }
  };

  return (
    <section className="w-full bg-white pb-16 pt-6 sm:pb-24 sm:pt-10">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 lg:px-5">
        {/* Heading Row */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-[#E51A4B] sm:text-base">
              Explore Market
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#111111] sm:text-[28px] lg:text-[32px]">
              Fastest Growing Real Estate Markets in India
            </h2>
          </div>

          <p className="max-w-[400px] text-sm leading-relaxed text-[#717171] sm:text-[15px]">
            Explore high potential cities driving India&apos;s real estate growth and
            investment returns.
          </p>
        </div>

        {/* 5-Column City Grid (horizontal snap-scroll on mobile/tablet, 5 cols on desktop) */}
        <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
          {cities.map((city) => (
            <article
              key={city.id}
              className="group flex w-[225px] shrink-0 snap-start flex-col overflow-hidden rounded-[6px] bg-white shadow-[0_6px_22px_rgba(0,0,0,0.08)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.12)] sm:w-[235px] lg:w-auto"
            >
              <div className="h-[118px] w-full overflow-hidden bg-neutral-200">
                <img
                  src={city.image}
                  alt={city.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="text-[16px] font-semibold text-[#111111]">
                    {city.name}
                  </h3>
                  <p className="mt-1.5 flex items-baseline gap-1.5 text-xs">
                    <span className="text-[#8D8D8D]">Avg Price</span>
                    <span className="font-semibold text-[#111111]">{city.avgPrice}</span>
                    <span className="text-[#8D8D8D]">/ sq. ft.</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleExploreCity(city.name)}
                  className="mt-4 flex h-[30px] w-full cursor-pointer items-center justify-between rounded-[4px] border border-[#D9D9D9] px-3 text-[11.5px] font-medium text-[#717171] transition hover:border-[#E51A4B] hover:bg-[#E51A4B] hover:text-white"
                >
                  <span>Explore {city.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

