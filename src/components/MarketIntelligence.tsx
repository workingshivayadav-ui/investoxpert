"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import type { MarketInsight } from "@/types/homepage";
import { useSnapCarousel } from "@/hooks/useSnapCarousel";
import { useConsultationModal } from "./ConsultationProvider";
import { CarouselControls } from "./CarouselControls";

interface MarketIntelligenceProps {
  insights: MarketInsight[];
}

export function MarketIntelligence({ insights }: MarketIntelligenceProps) {
  const {
    trackRef,
    offset,
    activeSlide,
    scrollToSlide,
    handleTrackScroll,
    handlePrev,
    handleNext,
  } = useSnapCarousel(insights.length);
  const { openInsightModal } = useConsultationModal();

  const orderedInsights = insights.map(
    (_, idx) => insights[(idx + offset) % insights.length]
  );

  return (
    <section id="market-intelligence" className="w-full bg-white pb-16 pt-8 sm:pb-24 sm:pt-12 lg:pb-28">
      <div className="relative mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Heading Block aligned with 1120px inner grid */}
        <div className="mx-auto max-w-[1120px]">
          <p className="text-xs font-medium uppercase tracking-wide text-[#E51A4B] sm:text-sm">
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
        <div className="relative mx-auto mt-7 max-w-[1120px] sm:mt-8">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous market insights"
            className="absolute -left-14 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#E51A4B] text-white shadow-md transition hover:bg-[#c91440] xl:flex"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-2 lg:gap-8 lg:overflow-visible lg:pb-0"
          >
            {orderedInsights.map((item) => (
              <article
                key={item.id}
                className="flex w-[84vw] max-w-[330px] shrink-0 snap-start flex-col overflow-hidden rounded-[8px] border border-[#EBE6E6] bg-white p-3.5 shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition hover:shadow-[0_10px_28px_rgba(0,0,0,0.09)] sm:w-[460px] sm:max-w-none sm:flex-row sm:items-stretch sm:gap-5 lg:w-auto lg:rounded-[6px]"
              >
                <div className="h-40 w-full shrink-0 overflow-hidden rounded-[6px] bg-neutral-900 sm:h-[180px] sm:w-[220px] lg:w-[246px] lg:rounded-[4px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-3 flex flex-1 flex-col justify-between sm:mt-0 sm:py-0.5">
                  <div>
                    <span className="inline-block rounded-[4px] bg-[#E51A4B] px-2.5 py-0.5 text-[11px] font-medium text-white sm:px-3 sm:py-1">
                      {item.tag}
                    </span>

                    <h3 className="mt-2.5 line-clamp-2 text-[15px] font-semibold leading-snug text-[#111111] sm:mt-3 sm:line-clamp-none sm:text-[16px]">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#717171] sm:mt-2 sm:line-clamp-3">
                      {item.excerpt}
                    </p>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-[#F3F0F0] pt-2.5 sm:mt-4 sm:border-t-0 sm:pt-0">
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
          <CarouselControls
            items={insights}
            activeSlide={activeSlide}
            onSelectSlide={scrollToSlide}
            onPrev={handlePrev}
            onNext={handleNext}
            indicatorGroupLabel="Slide indicators"
            itemAriaPrefix="View insight"
            prevAriaLabel="Previous market insights"
            nextAriaLabel="Next market insights"
          />
        </div>
      </div>
    </section>
  );
}
