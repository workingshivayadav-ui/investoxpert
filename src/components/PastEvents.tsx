"use client";

import { useState } from "react";
import { ArrowRight, Users } from "lucide-react";
import type { PastEvent } from "@/types/homepage";
import { useConsultationModal } from "./ConsultationProvider";

interface PastEventsProps {
  events: PastEvent[];
}

export function PastEvents({ events }: PastEventsProps) {
  const [offset, setOffset] = useState(0);
  const { openConsultation } = useConsultationModal();

  const orderedEvents = events.map(
    (_, idx) => events[(idx + offset) % events.length]
  );

  const handleRotate = () => {
    setOffset((prev) => (prev + 1) % events.length);
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="relative mx-auto w-full max-w-[1260px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-8 lg:flex-row lg:items-center lg:gap-7">
          {/* Left Copy */}
          <div className="lg:w-[250px] lg:shrink-0">
            <p className="text-xs font-medium uppercase tracking-wide text-[#E51A4B]">
              PAST EVENTS
            </p>
            <h2 className="mt-2 text-2xl font-semibold leading-snug text-[#111111] sm:text-[26px]">
              Meet, Learn &amp; Grow Together
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[#717171]">
              We bring homebuyers, investors, and experts together through events that
              help you learn, connect, and make better property decisions.
            </p>

            <button
              type="button"
              onClick={() => openConsultation("Upcoming InvestoXpert Property Expos")}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-[#E51A4B] px-5 py-2.5 text-xs font-medium text-white shadow-sm transition hover:bg-[#c91440]"
            >
              <span>View All Events</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Right 4 Event Cards */}
          <div className="relative flex-1">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1.85fr_1fr_1fr_1fr]">
              {orderedEvents.map((event) => (
                <article
                  key={event.id}
                  onClick={() => openConsultation(`Event Inquiry: ${event.title}`)}
                  className="group relative h-[210px] cursor-pointer overflow-hidden rounded-[6px] bg-neutral-900 shadow-md sm:h-[200px]"
                >
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                    <h3 className="text-[11px] font-semibold uppercase leading-tight tracking-wide">
                      {event.title}
                    </h3>
                    <p className="mt-0.5 text-[10px] text-white/80">{event.city}</p>
                    <p className="mt-1 flex items-center gap-1 text-[10px] text-white/90">
                      <Users className="h-3 w-3 shrink-0" />
                      <span>{event.attendees}</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Right Pink Circular Next Button */}
            <div className="mt-5 flex justify-center xl:mt-0">
              <button
                type="button"
                onClick={handleRotate}
                aria-label="Cycle past events"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#E51A4B] text-white shadow-md transition hover:bg-[#c91440] xl:absolute xl:-right-14 xl:top-1/2 xl:-translate-y-1/2"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

