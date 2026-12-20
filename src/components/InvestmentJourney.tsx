import type { JourneyStep } from "@/types/homepage";

interface InvestmentJourneyProps {
  steps: JourneyStep[];
}

const STEP_ICON_MAP: Record<JourneyStep["iconType"], string> = {
  search: "/icons/step-1.svg",
  expert: "/icons/step-2.svg",
  visit: "/icons/step-3.svg",
  loan: "/icons/step-4.svg",
  book: "/icons/step-5.svg",
  support: "/icons/step-6.svg",
};

function StepTextCard({
  step,
  iconPosition,
}: {
  step: JourneyStep;
  iconPosition: "left" | "right";
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 sm:gap-5 ${
        iconPosition === "left" ? "flex-row-reverse" : "flex-row"
      }`}
    >
      <div className="flex flex-1 items-start gap-3.5">
        <span className="text-2xl font-medium leading-none text-[#111111] sm:text-[30px]">
          {step.number}
        </span>
        <div className="max-w-[260px]">
          <h4 className="text-lg font-semibold text-[#111111] sm:text-[21px]">
            {step.title}
          </h4>
          <div className="my-1.5 h-px w-6 bg-neutral-700" />
          <p className="text-xs font-semibold text-[#111111]">{step.subtitle}</p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#717171]">
            {step.description}
          </p>
        </div>
      </div>

      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#FCE4EB] sm:h-24 sm:w-24">
        <img
          src={STEP_ICON_MAP[step.iconType]}
          alt=""
          aria-hidden="true"
          className="h-10 w-10 object-contain sm:h-12 sm:w-12"
        />
      </div>
    </div>
  );
}

export function InvestmentJourney({ steps }: InvestmentJourneyProps) {
  return (
    <section className="w-full bg-white pb-20 pt-4 sm:pb-24">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 lg:px-5">
        {/* Top Dark Split Banner */}
        <div className="grid grid-cols-1 overflow-hidden bg-[#00060D] text-white lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:col-span-6 lg:py-16">
            <p className="inline-block w-fit border-b border-[#E51A4B] pb-2 text-xs font-medium uppercase tracking-[0.06em] text-[#E51A4B] sm:text-sm">
              OUR INVESTMENT JOURNEY
            </p>
            <h2 className="mt-5 text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-[38px]">
              Buy Your Dream Home with Confidence
            </h2>
            <p className="mt-4 max-w-[400px] text-xs leading-relaxed text-white/80 sm:text-sm">
              Finding the right home doesn&apos;t have to be complicated. Our team
              guides you from property search to home ownership.
            </p>
          </div>

          <div className="relative min-h-[240px] sm:min-h-[300px] lg:col-span-6 lg:min-h-[350px]">
            <img
              src="/images/journey-banner.webp"
              alt="InvestoXpert advisors consulting a family"
              className="h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#00060D] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#00060D] lg:via-[#00060D]/25 lg:to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Sub-header */}
        <div className="mx-auto mt-14 max-w-[600px] text-center sm:mt-16">
          <h3 className="text-lg font-light uppercase tracking-[0.02em] text-[#111111] sm:text-[25px]">
            OUR COMMITMENT. YOUR GROWTH.
          </h3>
          <div className="mx-auto mt-3.5 h-px w-64 bg-[#E51A4B] sm:w-[340px]" />
          <p className="mt-4 text-sm leading-relaxed text-[#222222] sm:text-[15px]">
            Our experts guide you through every stage with clear advice, honest
            <br className="hidden sm:inline" /> support, and complete transparency.
          </p>
        </div>

        {/* Desktop Staggered 2-Column Zigzag Timeline (matches Figma exact density) */}
        <div className="relative mt-14 hidden lg:block">
          {/* Center Vertical Line + 6 Step Node Dots */}
          <div
            className="pointer-events-none absolute bottom-10 left-1/2 top-4 w-[1.5px] -translate-x-1/2 bg-neutral-800"
            aria-hidden="true"
          >
            {[6, 23, 41, 59, 76, 94].map((topPct) => (
              <span
                key={topPct}
                className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-black"
                style={{ top: `${topPct}%` }}
              />
            ))}
          </div>

          <div className="grid grid-cols-2 items-start gap-x-20">
            {/* Left Column: Photo 1, Step 02, Photo 3, Step 04, Photo 5, Step 06 */}
            <div className="space-y-9">
              {steps.map((step, idx) =>
                idx % 2 === 0 ? (
                  <div
                    key={`left-img-${step.number}`}
                    className="overflow-hidden rounded-[6px] bg-neutral-100 shadow-sm"
                  >
                    <img
                      src={step.image}
                      alt={step.title}
                      className="h-[222px] w-full object-cover"
                    />
                  </div>
                ) : (
                  <div key={`left-txt-${step.number}`} className="py-2">
                    <StepTextCard step={step} iconPosition="left" />
                  </div>
                )
              )}
            </div>

            {/* Right Column: Step 01, Photo 2, Step 03, Photo 4, Step 05, Photo 6 */}
            <div className="space-y-9 pt-2">
              {steps.map((step, idx) =>
                idx % 2 === 0 ? (
                  <div key={`right-txt-${step.number}`} className="py-2">
                    <StepTextCard step={step} iconPosition="right" />
                  </div>
                ) : (
                  <div
                    key={`right-img-${step.number}`}
                    className="overflow-hidden rounded-[6px] bg-neutral-100 shadow-sm"
                  >
                    <img
                      src={step.image}
                      alt={step.title}
                      className="h-[222px] w-full object-cover"
                    />
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Single-Column Timeline */}
        <div className="relative mt-12 lg:hidden">
          <div
            className="pointer-events-none absolute bottom-6 left-3 top-6 w-[1.5px] bg-neutral-800"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {steps.map((step) => (
              <div key={`mob-${step.number}`} className="relative space-y-5 pl-9">
                <span
                  className="absolute left-[7px] top-6 h-2.5 w-2.5 rounded-full bg-black"
                  aria-hidden="true"
                />
                <div className="overflow-hidden rounded-[6px] bg-neutral-100 shadow-sm">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="h-[200px] w-full object-cover sm:h-[235px]"
                  />
                </div>
                <StepTextCard step={step} iconPosition="right" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
