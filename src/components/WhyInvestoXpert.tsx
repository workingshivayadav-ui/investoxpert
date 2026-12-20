import { ArrowRight, Handshake, IndianRupee, ShieldCheck, TrendingUp } from "lucide-react";
import type { WhyFeature } from "@/types/homepage";

interface WhyInvestoXpertProps {
  features: WhyFeature[];
}

function FeatureIcon({ type, color }: { type: WhyFeature["iconType"]; color: string }) {
  const props = { className: "h-4 w-4", style: { color } };
  switch (type) {
    case "shield":
      return <ShieldCheck {...props} />;
    case "rupee":
      return <IndianRupee {...props} />;
    case "trend":
      return <TrendingUp {...props} />;
    case "handshake":
      return <Handshake {...props} />;
  }
}

export function WhyInvestoXpert({ features }: WhyInvestoXpertProps) {
  return (
    <section id="about-us" className="w-full bg-[#F4F2F1] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-5">
        {/* Left Copy */}
        <div className="lg:w-[290px] lg:shrink-0">
          <p className="text-xs font-medium uppercase tracking-wide text-[#E51A4B]">
            WHY INVESTOXPERT
          </p>
          <h2 className="mt-2 text-2xl font-semibold leading-snug text-[#111111] sm:text-[26px]">
            Why Thousands Trust InvestoXpert
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[#717171] sm:text-[13px]">
            Backed by market expertise, trusted partnerships, and a client-first
            approach, we help investors make informed real estate decisions with
            confidence.
          </p>
          <a
            href="#what-we-stand-for"
            className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#111111] transition hover:text-[#E51A4B] sm:text-[13px]"
          >
            <span>Know more about us</span>
            <ArrowRight className="h-4 w-4 text-[#E51A4B]" />
          </a>
        </div>

        {/* Right 4 Feature Cards */}
        <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.id}
              className="flex flex-col rounded-[6px] border border-[#EAE6E4] bg-white p-5 shadow-[0_6px_18px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.08)]"
            >
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full"
                style={{ backgroundColor: feature.iconBg }}
              >
                <FeatureIcon type={feature.iconType} color={feature.iconColor} />
              </div>

              <h3 className="mt-4 text-[14.5px] font-semibold text-[#111111]">
                {feature.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#717171]">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

