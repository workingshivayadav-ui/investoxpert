"use client";

import type { VideoTestimonial } from "@/types/homepage";

interface VideoTestimonialModalProps {
  testimonial: VideoTestimonial;
}

export function VideoTestimonialModal({ testimonial }: VideoTestimonialModalProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-[#E51A4B]">
        Homebuyer Story • {testimonial.locationLabel}
      </p>
      <h3 className="mt-1 text-xl font-semibold text-neutral-900">
        {testimonial.name.replace(/,$/, "")}
      </h3>
      <div className="relative mt-4 overflow-hidden rounded-xl bg-black">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="h-56 w-full object-cover opacity-90"
        />
        <div className="absolute bottom-3 right-3 rounded bg-black/75 px-2.5 py-1 text-xs font-medium text-white">
          {testimonial.duration}
        </div>
      </div>
      <blockquote className="mt-4 border-l-2 border-[#E51A4B] pl-3.5 text-sm italic text-neutral-700">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <p className="mt-2 text-xs font-medium text-neutral-500">
        {testimonial.subtitle}
      </p>
    </div>
  );
}
