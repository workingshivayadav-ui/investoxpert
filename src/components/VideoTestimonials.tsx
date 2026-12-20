"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { VideoTestimonial } from "@/types/homepage";
import { useConsultationModal } from "./ConsultationProvider";

interface VideoTestimonialsProps {
  testimonials: VideoTestimonial[];
}

export function VideoTestimonials({ testimonials }: VideoTestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { openVideoModal } = useConsultationModal();

  const activeTestimonial = testimonials[activeIndex] ?? testimonials[0];
  const sidebarItems = testimonials
    .map((item, index) => ({ item, index }))
    .filter(({ index }) => index !== activeIndex)
    .slice(0, 3);

  return (
    <section className="w-full bg-[#0B1310] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-7 lg:px-5">
        {/* Left Column */}
        <div className="lg:col-span-3">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-white/80">
            VIDEO TESTIMONIALS
          </p>
          <h2 className="mt-2 text-2xl font-semibold leading-tight text-white sm:text-[32px]">
            Their Stories
            <br />
            Say It Best
          </h2>
          <p className="mt-4 text-xs leading-relaxed text-white/75 sm:text-[13px]">
            Hear from the families and investors who trusted us with one of life&apos;s
            most important decisions.
          </p>

          <button
            type="button"
            onClick={() => openVideoModal(activeTestimonial)}
            className="mt-7 inline-flex cursor-pointer items-center gap-3 text-sm font-medium text-white transition hover:text-[#E51A4B]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 transition hover:bg-[#E51A4B]">
              <Play className="ml-0.5 h-4 w-4 fill-white text-white" />
            </span>
            <span>Watch All Stories</span>
          </button>
        </div>

        {/* Center Featured Video Card */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[8px] border border-white/25 bg-black">
            <div
              onClick={() => openVideoModal(activeTestimonial)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openVideoModal(activeTestimonial);
                }
              }}
              aria-label={`Play video testimonial from ${activeTestimonial.name}`}
              className="group relative h-[230px] w-full cursor-pointer overflow-hidden sm:h-[260px]"
            >
              <img
                src={activeTestimonial.image}
                alt={activeTestimonial.name}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/35">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/70 bg-white/25 backdrop-blur-xs transition group-hover:scale-110 group-hover:bg-[#E51A4B]">
                  <Play className="ml-0.5 h-6 w-6 fill-white text-white" />
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-xs leading-relaxed text-white/90 sm:text-[13px]">
                &ldquo;{activeTestimonial.quote}&rdquo;
              </p>
              <p className="mt-3 text-xs font-semibold text-white">
                — {activeTestimonial.name}
              </p>
              <p className="text-[11px] italic text-white/70">
                {activeTestimonial.subtitle}
              </p>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {testimonials.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                aria-label={`Show testimonial ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 w-2 cursor-pointer rounded-full transition ${
                  idx === activeIndex ? "bg-white" : "bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Playlist Stack */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-3 lg:grid-cols-1">
          {sidebarItems.map(({ item, index }) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group flex cursor-pointer items-center gap-3 overflow-hidden rounded-[6px] border border-white/15 bg-white/[0.03] p-2 text-left transition hover:border-[#E51A4B]/70 hover:bg-white/[0.07]"
            >
              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-[4px] bg-neutral-900">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover opacity-85 transition group-hover:opacity-100"
                />
                <span className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white/30 backdrop-blur-xs">
                  <Play className="ml-0.5 h-2.5 w-2.5 fill-white text-white" />
                </span>
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white">
                  {item.name.replace(/,$/, "")}
                </p>
                <p className="mt-0.5 text-[10.5px] text-white/70">
                  InvestoXpert in{" "}
                  <span className="text-[#E51A4B]">{item.locationLabel}</span>
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

