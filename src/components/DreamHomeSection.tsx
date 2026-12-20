"use client";

import { ArrowRight } from "lucide-react";
import { useConsultationModal } from "./ConsultationProvider";

export function DreamHomeSection() {
  const { openConsultation } = useConsultationModal();

  return (
    <section className="w-full overflow-hidden border-y border-[#D9D9D9] bg-[#EBEBEB] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-5">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <h2 className="text-3xl font-semibold leading-[1.18] tracking-tight text-[#111111] sm:text-4xl lg:text-[42px] xl:text-[46px]">
            Your Dream Home Is Just
            <br className="hidden sm:inline" /> One Connection Away
          </h2>
          <p className="mt-4 max-w-[490px] text-sm leading-relaxed text-[#222222] sm:text-base lg:text-[18px]">
            A personalized experience, expert guidance, and the right opportunities,
            all connected to help you invest with confidence.
          </p>

          <button
            type="button"
            onClick={() => openConsultation("Connect With InvestoXpert")}
            className="mt-7 inline-flex cursor-pointer items-center gap-3 rounded-[6px] bg-[#E51A4B] px-6 py-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#c91440] sm:text-base"
          >
            <span>Connect With Us Now</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Right Family Cutout (horizontally mirrored to match Figma orientation + soft floor reflection) */}
        <div className="relative flex flex-col items-center justify-center lg:col-span-5 lg:items-end">
          <img
            src="/images/dream-home-family.webp"
            alt="Happy family holding a dream home miniature"
            className="h-auto w-full max-w-[440px] -scale-x-100 object-contain lg:max-w-[500px]"
            style={{
              WebkitBoxReflect:
                "below -32px linear-gradient(transparent 60%, rgba(255,255,255,0.22))",
            }}
          />
        </div>
      </div>
    </section>
  );
}
