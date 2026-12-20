"use client";

import { useConsultationModal } from "./ConsultationProvider";

export function ConsultationBanner() {
  const { openConsultation } = useConsultationModal();

  return (
    <section className="relative w-full overflow-hidden bg-[#120d0a] py-20 text-white sm:py-24 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-85"
        style={{ backgroundImage: "url('/images/consultation-banner.webp')" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-4 sm:px-6 lg:px-5">
        <div className="max-w-[600px] lg:ml-14">
          <p className="text-xs font-medium uppercase tracking-[0.06em] text-white/90 sm:text-base lg:text-lg">
            YOUR JOURNEY STARTS HERE
          </p>
          <h2 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Schedule a Free Consultation
          </h2>
          <p className="mt-3 max-w-[520px] text-xs leading-relaxed text-white/85 sm:text-sm">
            A home is more than just a place, it&apos;s where your story begins.
            We&apos;re here to listen, guide, and make your dream home a reality, step
            by step.
          </p>

          <button
            type="button"
            onClick={() => openConsultation("Schedule a Free Consultation")}
            className="mt-7 cursor-pointer rounded-[4px] bg-[#E51A4B] px-6 py-2.5 text-xs font-medium text-white shadow-sm transition hover:bg-[#c91440] sm:text-sm"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}

