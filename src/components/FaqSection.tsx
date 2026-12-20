"use client";

import { useState } from "react";
import { ArrowRight, Calendar, HelpCircle, Minus, Phone, Plus } from "lucide-react";
import type { FaqItem } from "@/types/homepage";
import { useConsultationModal } from "./ConsultationProvider";

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  const [openIds, setOpenIds] = useState<string[]>([]);
  const { openConsultation } = useConsultationModal();

  const toggleFaq = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (openIds.length === faqs.length) {
      setOpenIds([]);
    } else {
      setOpenIds(faqs.map((f) => f.id));
    }
  };

  return (
    <section className="w-full bg-white pb-16 pt-0 sm:pb-20">
      {/* Top Split Row */}
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center lg:grid-cols-12">
        <div className="px-4 py-12 sm:px-8 lg:col-span-6 lg:px-10 lg:py-16 xl:pl-28 xl:pr-10">
          <p className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-[#E51A4B]">
            <span className="h-px w-6 bg-[#E51A4B]" aria-hidden="true" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </p>

          <h2 className="mt-4 text-3xl font-semibold leading-[1.15] tracking-tight text-[#111111] sm:text-4xl lg:text-[42px]">
            Every Great Investment
            <br />
            Starts With <span className="text-[#E51A4B]">A Conversation</span>
          </h2>

          <p className="mt-4 max-w-[440px] text-xs leading-relaxed text-[#555555] sm:text-sm">
            Whether you&apos;re buying your first home or expanding your portfolio,
            connect with our advisors to discover opportunities aligned with your goals.
          </p>

          <div className="mt-7 flex flex-col flex-wrap gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openConsultation("Schedule a Free Consultation")}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-[#E51A4B] px-5 py-3 text-[11px] font-medium uppercase tracking-wide text-white shadow-sm transition hover:bg-[#c91440]"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>SCHEDULE A FREE CONSULTATION</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => openConsultation("Talk to an Investment Advisor")}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-[#8D8D8D] px-5 py-3 text-[11px] font-medium uppercase tracking-wide text-white shadow-sm transition hover:bg-[#717171]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>TALK TO AN INVESTMENT ADVISOR</span>
            </button>
          </div>
        </div>

        <div className="h-[280px] w-full overflow-hidden bg-neutral-900 sm:h-[360px] lg:col-span-6 lg:h-[460px]">
          <img
            src="/images/faq-conversation.webp"
            alt="Investment advisors meeting with homebuyers"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Bottom FAQ Accordion Card */}
      <div className="mx-auto mt-4 w-full max-w-[1220px] px-4 sm:px-6 lg:mt-0 lg:px-5">
        <div className="grid grid-cols-1 gap-8 rounded-[6px] bg-[#FAF9F9] p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
          {/* Left Question Badge */}
          <div className="flex items-start gap-5 lg:col-span-5">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-[#E51A4B] bg-[#FCE4EB]/50 text-[#E51A4B]">
              <HelpCircle className="h-10 w-10" strokeWidth={1.6} />
            </div>

            <div>
              <h3 className="text-base font-semibold text-[#111111] sm:text-lg">
                Still have questions?
              </h3>
              <p className="mt-1.5 max-w-[230px] text-xs leading-relaxed text-[#717171]">
                Explore Answers To Some Of The Most Common Queries From Investors Like
                You.
              </p>
              <button
                type="button"
                onClick={toggleAll}
                className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#E51A4B] hover:underline"
              >
                <span>
                  {openIds.length === faqs.length ? "COLLAPSE ALL FAQs" : "VIEW ALL FAQs"}
                </span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="divide-y divide-neutral-200 lg:col-span-7">
            {faqs.map((faq) => {
              const isOpen = openIds.includes(faq.id);
              return (
                <div key={faq.id} className="py-3">
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-xs font-medium text-[#222222] transition hover:text-[#E51A4B] sm:text-[13.5px]"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-[#E51A4B]" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-[#E51A4B]" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-2 pr-6 text-xs leading-relaxed text-[#717171]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

