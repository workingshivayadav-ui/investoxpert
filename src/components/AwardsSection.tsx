"use client";

import type { AwardItem } from "@/types/homepage";
import { useConsultationModal } from "./ConsultationProvider";

interface AwardsSectionProps {
  awards: AwardItem[];
}

export function AwardsSection({ awards }: AwardsSectionProps) {
  const { openConsultation } = useConsultationModal();

  return (
    <section className="w-full bg-[#EFF4F7] pb-16 pt-16 sm:pb-20 sm:pt-24">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 lg:px-5">
        <p className="text-sm font-medium uppercase tracking-wide text-[#E51A4B]">
          AWARD &amp; RECOGNITION
        </p>
        <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#111111] sm:text-[30px] lg:text-[32px]">
          A Decade of Trust. A Legacy of Excellence.
        </h2>
        <p className="mt-2 max-w-[520px] text-xs leading-relaxed text-[#717171] sm:text-sm">
          Our achievements are a reflection of the trust of our clients, the strength of
          our partnerships, and our commitment to raising industry standards.
        </p>

        {/* 2x2 Award Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {awards.map((award) => (
            <article
              key={award.id}
              className="flex flex-col overflow-hidden rounded-[6px] border border-[#EBE6E6] bg-white p-3.5 shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition hover:shadow-[0_10px_28px_rgba(0,0,0,0.09)] sm:flex-row sm:items-stretch sm:gap-5"
            >
              <div className="h-48 w-full shrink-0 overflow-hidden rounded-[4px] bg-neutral-200 sm:h-[180px] sm:w-[230px] md:w-[246px]">
                <img
                  src={award.image}
                  alt={award.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-3 flex flex-1 flex-col justify-between sm:mt-0 sm:py-0.5">
                <div>
                  <span className="inline-block rounded-[4px] bg-[#E51A4B] px-3.5 py-1 text-[11px] font-medium text-white">
                    {award.tag}
                  </span>

                  <h3 className="mt-3 text-[15px] font-semibold leading-snug text-[#111111] sm:text-[16px]">
                    {award.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#717171]">
                    {award.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => openConsultation(`Award Inquiry: ${award.title}`)}
                    className="cursor-pointer text-xs font-medium text-[#717171] transition hover:text-[#E51A4B]"
                  >
                    Read more...
                  </button>

                  {award.sourceIcon ? (
                    <img
                      src={award.sourceIcon}
                      alt={award.source}
                      className="h-3.5 w-auto object-contain"
                    />
                  ) : (
                    <span className="text-xs font-semibold text-[#111111]">
                      {award.source}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Full-Width CTA Bar */}
        <button
          type="button"
          onClick={() => openConsultation("All Awards & Media Coverage")}
          className="mt-8 flex h-10 w-full cursor-pointer items-center justify-center rounded-[5px] bg-[#E51A4B] text-xs font-medium text-white shadow-sm transition hover:bg-[#c91440] sm:text-sm"
        >
          Click Here To View All
        </button>
      </div>
    </section>
  );
}

