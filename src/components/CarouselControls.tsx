"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";

interface CarouselControlsProps {
  items: { id: string }[];
  activeSlide: number;
  onSelectSlide: (idx: number) => void;
  onPrev: () => void;
  onNext: () => void;
  indicatorGroupLabel: string;
  itemAriaPrefix: string;
  prevAriaLabel: string;
  nextAriaLabel: string;
  wrapperClassName?: string;
  prevButtonClassName?: string;
  nextButtonClassName?: string;
}

/**
 * Reusable mobile/tablet carousel indicators and directional navigation controls.
 */
export function CarouselControls({
  items,
  activeSlide,
  onSelectSlide,
  onPrev,
  onNext,
  indicatorGroupLabel,
  itemAriaPrefix,
  prevAriaLabel,
  nextAriaLabel,
  wrapperClassName = "mt-4 flex items-center justify-between gap-4 lg:justify-center xl:hidden",
  prevButtonClassName = "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#E51A4B] text-white shadow-sm transition hover:bg-[#c91440]",
  nextButtonClassName = "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#E51A4B] text-white shadow-sm transition hover:bg-[#c91440]",
}: CarouselControlsProps) {
  return (
    <div className={wrapperClassName}>
      <div className="flex items-center gap-1.5 lg:hidden" aria-label={indicatorGroupLabel}>
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectSlide(idx)}
            aria-label={`${itemAriaPrefix} ${idx + 1}`}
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
          onClick={onPrev}
          aria-label={prevAriaLabel}
          className={prevButtonClassName}
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label={nextAriaLabel}
          className={nextButtonClassName}
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
