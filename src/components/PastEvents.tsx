"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Users } from "lucide-react";
import type { PastEvent } from "@/types/homepage";
import { useConsultationModal } from "./ConsultationProvider";

interface PastEventsProps {
  events: PastEvent[];
}

export function PastEvents({ events }: PastEventsProps) {
  const [offset, setOffset] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const { openConsultation } = useConsultationModal();

  const orderedEvents = events.map(
    (_, idx) => events[(idx + offset) % events.length]
  );

  const isHorizontalTrack = () => {
    const el = trackRef.current;
    return Boolean(el && el.scrollWidth > el.clientWidth + 8);
  };

  const scrollToSlide = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const bounded = (index + events.length) % events.length;
    const card = el.children[bounded] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - el.offsetLeft,
        behavior: "smooth",
      });
    }
    setActiveSlide(bounded);
  };

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el || !isHorizontalTrack()) return;
    const children = Array.from(el.children) as HTMLElement[];
    let closestIdx = 0;
    let minDistance = Infinity;
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - el.offsetLeft - el.scrollLeft);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });
    setActiveSlide(closestIdx);
  };

  const handlePrev = () => {
    if (isHorizontalTrack()) {
      scrollToSlide(activeSlide - 1);
      return;
    }
    setOffset((prev) => (prev - 1 + events.length) % events.length);
  };

  const handleRotate = () => {
    if (isHorizontalTrack()) {
      scrollToSlide(activeSlide + 1);
      return;
    }
    setOffset((prev) => (prev + 1) % events.length);
  };

  return (
    <section className="w-full bg-white py-14 sm:py-20 lg:py-24">
      <div className="relative mx-auto w-full max-w-[1260px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-6 sm:gap-8 lg:flex-row lg:items-center lg:gap-7">
          {/* Left Copy */}
          <div className="lg:w-[250px] lg:shrink-0">
            <p className="text-xs font-medium uppercase tracking-wide text-[#E51A4B]">
              PAST EVENTS
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold leading-snug text-[#111111] sm:mt-2 sm:text-[26px]">
              Meet, Learn &amp; Grow Together
            </h2>
            <p className="mt-2.5 max-w-[460px] text-xs leading-relaxed text-[#717171] sm:mt-3">
              We bring homebuyers, investors, and experts together through events that
              help you learn, connect, and make better property decisions.
            </p>

            <button
              type="button"
              onClick={() => openConsultation("Upcoming InvestoXpert Property Expos")}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-[#E51A4B] px-5 py-2.5 text-xs font-medium text-white shadow-sm transition hover:bg-[#c91440] sm:mt-5"
            >
              <span>View All Events</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Right 4 Event Cards (horizontal snap-scroll strip on mobile/tablet, editorial 4-column grid on desktop) */}
          <div className="relative min-w-0 flex-1">
            <div
              ref={trackRef}
              onScroll={handleTrackScroll}
              className="no-scrollbar flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 lg:grid lg:grid-cols-[1.85fr_1fr_1fr_1fr] lg:gap-3 lg:overflow-visible lg:pb-0"
            >
              {orderedEvents.map((event) => (
                <article
                  key={event.id}
                  onClick={() => openConsultation(`Event Inquiry: ${event.title}`)}
                  className="group relative h-[230px] w-[76vw] max-w-[285px] shrink-0 snap-start cursor-pointer overflow-hidden rounded-[8px] bg-neutral-900 shadow-md sm:w-[260px] lg:h-[200px] lg:w-auto lg:max-w-none lg:rounded-[6px]"
                >
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white lg:p-3.5">
                    <h3 className="text-[13px] font-semibold uppercase leading-tight tracking-wide lg:text-[11px]">
                      {event.title}
                    </h3>
                    <p className="mt-1 text-[11px] text-white/85 lg:mt-0.5 lg:text-[10px] lg:text-white/80">
                      {event.city}
                    </p>
                    <p className="mt-1.5 flex items-center gap-1 text-[11px] text-white/90 lg:mt-1 lg:text-[10px]">
                      <Users className="h-3.5 w-3.5 shrink-0 lg:h-3 lg:w-3" />
                      <span>{event.attendees}</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Mobile / Tablet Carousel Controls & Desktop Circular Next Button */}
            <div className="mt-4 flex items-center justify-between gap-4 lg:justify-center xl:mt-0">
              <div className="flex items-center gap-1.5 lg:hidden" aria-label="Event slide indicators">
                {events.map((event, idx) => (
                  <button
                    key={event.id}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`View event ${idx + 1}`}
                    className={`h-2 cursor-pointer rounded-full transition-all ${
                      activeSlide === idx
                        ? "w-6 bg-[#E51A4B]"
                        : "w-2 bg-[#E5D5D9] hover:bg-[#c8aeb5]"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous past events"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#E51A4B] text-white shadow-sm transition hover:bg-[#c91440] lg:hidden"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleRotate}
                  aria-label="Cycle past events"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#E51A4B] text-white shadow-md transition hover:bg-[#c91440] lg:h-10 lg:w-10 xl:absolute xl:-right-14 xl:top-1/2 xl:-translate-y-1/2"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

