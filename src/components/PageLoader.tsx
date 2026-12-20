"use client";

import { useEffect, useState } from "react";

export function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      const raf = window.requestAnimationFrame(() => {
        setProgress(100);
        setIsFading(true);
      });
      const t = window.setTimeout(() => setIsDone(true), 220);
      return () => {
        window.cancelAnimationFrame(raf);
        window.clearTimeout(t);
      };
    }

    let rafId = 0;
    let fadeTimer = 0;
    let doneTimer = 0;
    const minDurationMs = 1350;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rawRatio = Math.min(elapsed / minDurationMs, 1);
      // Smooth ease-out progression that feels organic like asset hydration
      const eased = 1 - Math.pow(1 - rawRatio, 2.2);
      const targetProgress = Math.round(eased * 100);

      if (rawRatio < 1 || document.readyState !== "complete") {
        // Hold around 96-99% only if document images/resources are still settling
        const capped =
          rawRatio >= 1 && document.readyState !== "complete"
            ? 98
            : Math.min(targetProgress, 99);
        setProgress(capped);
        rafId = window.requestAnimationFrame(tick);
      } else {
        setProgress(100);
        fadeTimer = window.setTimeout(() => {
          setIsFading(true);
          doneTimer = window.setTimeout(() => {
            setIsDone(true);
          }, 420);
        }, 160);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading InvestoXpert ${progress}%`}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6 transition-all duration-400 ease-out ${
        isFading ? "pointer-events-none scale-[1.015] opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex w-full max-w-[820px] flex-col items-center select-none">
        {/* Brand Wordmark with bottom-to-top fill level + sub-mark */}
        <div className="relative inline-flex flex-col items-center">
          <div className="relative inline-block leading-none">
            {/* Base Unfilled Wordmark Layer */}
            <span
              aria-hidden="true"
              className="block font-bold uppercase tracking-[0.035em] text-[#D8DCE0] text-[clamp(2.1rem,8.4vw,6.1rem)] leading-[0.95]"
            >
              INVESTOXPERT
            </span>

            {/* Rising Filled Wordmark Layer (calibrated to uppercase glyph bounds) */}
            <span
              style={{
                clipPath: `inset(${
                  progress === 0
                    ? 100
                    : progress === 100
                      ? 0
                      : Math.round((100 - progress) * 0.74 + 12)
                }% 0 0 0)`,
              }}
              className="absolute inset-0 block font-bold uppercase tracking-[0.035em] text-[#0F172A] text-[clamp(2.1rem,8.4vw,6.1rem)] leading-[0.95] transition-[clip-path] duration-75 ease-linear"
            >
              INVESTOXPERT
            </span>
          </div>

          {/* Below-wordmark accents: floating InvestoXpert dots + right-aligned subtitle */}
          <div className="mt-1.5 flex w-full items-start justify-between sm:mt-2">
            {/* Left spacer to align floating circles slightly left of center like sample */}
            <div className="relative ml-[34%] flex items-start gap-1 sm:ml-[38%]">
              <span
                aria-hidden="true"
                className="block h-2.5 w-2.5 rounded-full bg-[#F7A92D] sm:h-3 sm:w-3"
                style={{
                  transform: `translateY(${Math.max(0, (100 - progress) * 0.08)}px)`,
                }}
              />
              <span
                aria-hidden="true"
                className="-mt-1.5 block h-5 w-5 rounded-full bg-[#E51A4B] sm:-mt-2 sm:h-7 sm:w-7"
                style={{
                  transform: `translateY(${Math.max(0, (100 - progress) * 0.05)}px)`,
                }}
              />
            </div>

            {/* Right-aligned stacked brand descriptor matching sample layout */}
            <div className="text-right font-normal leading-[1.08] tracking-wide text-[#E51A4B] text-[15px] sm:text-[24px] md:text-[28px]">
              <span className="block">redefining</span>
              <span className="block">realty</span>
            </div>
          </div>
        </div>

        {/* Numeric Percentage Counter */}
        <div className="mt-10 flex items-baseline justify-center sm:mt-14">
          <span className="text-3xl font-semibold tracking-tight text-[#0F172A] tabular-nums sm:text-4xl">
            {progress}
          </span>
          <span className="ml-0.5 text-lg font-semibold text-[#E51A4B] sm:text-xl">
            %
          </span>
        </div>

        {/* Brand Tagline */}
        <p className="mt-3 text-center text-[10px] font-medium uppercase tracking-[0.26em] text-[#7D8794] sm:mt-4 sm:text-xs">
          INVEST WITH CONFIDENCE. THINK INVESTOXPERT!
        </p>
      </div>
    </div>
  );
}
