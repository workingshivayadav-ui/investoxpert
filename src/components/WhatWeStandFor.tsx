import type { CoreValue } from "@/types/homepage";

interface WhatWeStandForProps {
  values: CoreValue[];
}

const VALUE_ICON_MAP: Record<CoreValue["iconType"], string> = {
  integrity: "/icons/value-integrity.svg",
  accountability: "/icons/value-accountability.svg",
  commitment: "/icons/value-commitment.svg",
  excellence: "/icons/value-excellence.svg",
};

export function WhatWeStandFor({ values }: WhatWeStandForProps) {
  return (
    <section
      id="what-we-stand-for"
      className="w-full bg-white pb-16 pt-6 sm:pb-24 sm:pt-10"
    >
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 lg:px-5">
        {/* Top Row: Heading Left + Team Photo Right */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:pt-2">
            <h2 className="text-3xl font-semibold tracking-tight text-[#111111] sm:text-[38px]">
              What We Stand For
            </h2>
            <div className="mt-4 h-[1.5px] w-14 bg-neutral-400" />
            <p className="mt-4 max-w-[340px] text-sm leading-relaxed text-[#717171]">
              Guiding every interaction, every relationship, every outcome.
            </p>
          </div>

          <div className="overflow-hidden rounded-[4px] bg-neutral-100 shadow-sm lg:col-span-7">
            <img
              src="/images/team-photo.webp"
              alt="InvestoXpert Team"
              className="h-[260px] w-full object-cover sm:h-[340px] lg:h-[460px]"
            />
          </div>
        </div>

        {/* Overlapping White 4-Column Values Card (slightly inset on right so team photo peeks on right edge like Figma) */}
        <div className="relative z-10 -mt-10 mr-0 rounded-[12px] border border-neutral-100 bg-white px-2 py-6 shadow-[0_14px_40px_rgba(0,0,0,0.09)] sm:-mt-16 sm:py-8 lg:-mt-28 lg:mr-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val, idx) => (
              <div
                key={val.id}
                className={`flex flex-col items-center border-neutral-300/80 px-5 py-4 text-center sm:px-6 ${
                  idx < 3 ? "border-b" : ""
                } ${idx % 2 === 0 ? "sm:border-r" : ""} ${
                  idx < 2 ? "sm:border-b" : "sm:border-b-0"
                } lg:border-b-0 lg:border-r lg:last:border-r-0`}
              >
                <img
                  src={VALUE_ICON_MAP[val.iconType]}
                  alt=""
                  aria-hidden="true"
                  className="h-11 w-11 object-contain"
                />
                <h3 className="mt-4 text-xs font-semibold uppercase tracking-wide text-[#111111] sm:text-[13px]">
                  {val.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#555555]">
                  {val.description}
                </p>
                <div className="mt-5 h-[2px] w-9 bg-neutral-400" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
