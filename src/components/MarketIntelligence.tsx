"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { MarketInsight } from "@/types/homepage";
import { useConsultationModal } from "./ConsultationProvider";

interface MarketIntelligenceProps {
  insights: MarketInsight[];
}

export function MarketIntelligence({ insights }: MarketIntelligenceProps) {
  const [offset, setOffset] = useState(0);
  const { openInsightModal } = useConsultationModal();

  const orderedInsights = insights.map(
    (_, idx) => insights[(idx + offset) % insights.length]
  );

  const handlePrev = () => {
    setOffset((prev) => (prev - 1 + insights.length) % insights.length);
  };

  const handleNext = () => {
    setOffset((prev) => (prev + 1) % insights.length);
  };

  return (
    <section id="market-intelligence" className="w-full bg-white pb-20 pt-8 sm:pb-28 sm:pt-12">
      <div className="relative mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Heading Block aligned with 1120px inner grid */}
        <div className="mx-auto max-w-[1120px]">
          <p className="text-sm font-medium uppercase tracking-wide text-[#E51A4B]">
            MARKET INTELLIGENCE
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#111111] sm:text-[30px] lg:text-[32px]">
            Insights That Move Markets
          </h2>
          <p className="mt-2 max-w-[460px] text-xs leading-relaxed text-[#717171] sm:text-sm">
            Stay ahead with expert perspectives, industry developments, and market
            analysis shaping the future of real estate.
          </p>
        </div>

        {/* Carousel Wrapper with flanking pink arrows on xl */}
        <div className="relative mx-auto mt-8 max-w-[1120px]">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous market insights"
            className="absolute -left-14 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#E51A4B] text-white shadow-md transition hover:bg-[#c91440] xl:flex"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {orderedInsights.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-[6px] border border-[#EBE6E6] bg-white p-3.5 shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition hover:shadow-[0_10px_28px_rgba(0,0,0,0.09)] sm:flex-row sm:items-stretch sm:gap-5"
              >
                <div className="h-48 w-full shrink-0 overflow-hidden rounded-[4px] bg-neutral-900 sm:h-[180px] sm:w-[230px] md:w-[246px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-3 flex flex-1 flex-col justify-between sm:mt-0 sm:py-0.5">
                  <div>
                    <span className="inline-block rounded-[4px] bg-[#E51A4B] px-3 py-1 text-[11px] font-medium text-white">
                      {item.tag}
                    </span>

                    <h3 className="mt-3 text-[15px] font-semibold leading-snug text-[#111111] sm:text-[16px]">
                      {item.title}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#717171]">
                      {item.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openInsightModal(item)}
                      className="cursor-pointer text-xs font-medium text-[#717171] transition hover:text-[#E51A4B]"
                    >
                      Read more...
                    </button>

                    <img
                      src={item.publicationLogo}
                      alt={item.publicationName}
                      className="h-3.5 w-auto max-w-[96px] object-contain"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next market insights"
            className="absolute -right-14 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#E51A4B] text-white shadow-md transition hover:bg-[#c91440] xl:flex"
          >
            <ArrowRight className="h-4 w-4" />
          </button>

          {/* Mobile / Tablet Carousel Controls */}
          <div className="mt-6 flex items-center justify-center gap-4 xl:hidden">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous market insights"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#E51A4B] text-white shadow-sm transition hover:bg-[#c91440]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next market insights"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#E51A4B] text-white shadow-sm transition hover:bg-[#c91440]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
