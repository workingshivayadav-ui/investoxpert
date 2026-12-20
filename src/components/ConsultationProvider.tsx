"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { X, CheckCircle2, Phone, Calendar, Sparkles, MapPin } from "lucide-react";
import type { MarketInsight, PropertyProject, VideoTestimonial } from "@/types/homepage";

type ModalState =
  | { type: "closed" }
  | { type: "consultation"; subject?: string; city?: string }
  | { type: "project"; project: PropertyProject }
  | { type: "insight"; insight: MarketInsight }
  | { type: "video"; testimonial: VideoTestimonial };

interface ConsultationContextValue {
  openConsultation: (subject?: string, city?: string) => void;
  openProjectModal: (project: PropertyProject) => void;
  openInsightModal: (insight: MarketInsight) => void;
  openVideoModal: (testimonial: VideoTestimonial) => void;
  activeCityFilter: string;
  setActiveCityFilter: (city: string) => void;
  searchFilter: string;
  setSearchFilter: (q: string) => void;
}

const ConsultationContext = createContext<ConsultationContextValue | null>(null);

export function useConsultationModal() {
  const ctx = useContext(ConsultationContext);
  if (!ctx) {
    throw new Error("useConsultationModal must be used inside ConsultationProvider");
  }
  return ctx;
}

export function ConsultationProvider({ children }: { children: React.ReactNode }) {
  const [modal, setModal] = useState<ModalState>({ type: "closed" });
  const [submitted, setSubmitted] = useState(false);
  const [activeCityFilter, setActiveCityFilter] = useState<string>("Gurgaon");
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "Gurgaon",
    message: "",
  });

  const openConsultation = (subject?: string, city?: string) => {
    setSubmitted(false);
    setFormData((prev) => ({
      ...prev,
      city: city || prev.city,
      message: subject ? `Interested in: ${subject}` : "",
    }));
    setModal({ type: "consultation", subject, city });
  };

  const openProjectModal = (project: PropertyProject) => {
    setSubmitted(false);
    setModal({ type: "project", project });
  };

  const openInsightModal = (insight: MarketInsight) => {
    setModal({ type: "insight", insight });
  };

  const openVideoModal = (testimonial: VideoTestimonial) => {
    setModal({ type: "video", testimonial });
  };

  const closeModal = () => setModal({ type: "closed" });

  useEffect(() => {
    if (modal.type === "closed") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modal.type]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <ConsultationContext.Provider
      value={{
        openConsultation,
        openProjectModal,
        openInsightModal,
        openVideoModal,
        activeCityFilter,
        setActiveCityFilter,
        searchFilter,
        setSearchFilter,
      }}
    >
      {children}

      {modal.type !== "closed" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={closeModal}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close dialog"
              className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-neutral-300 bg-white text-[#111111] shadow-md transition hover:border-[#E51A4B] hover:bg-[#E51A4B] hover:text-white"
            >
              <X className="h-5 w-5" strokeWidth={2.5} />
            </button>

            {modal.type === "consultation" && (
              <>
                {submitted ? (
                  <div className="py-6 text-center">
                    <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-[#198838]" />
                    <h3 className="text-xl font-semibold text-neutral-900">
                      Consultation Request Received
                    </h3>
                    <p className="mt-2 text-sm text-neutral-600">
                      Thank you, {formData.name || "Investor"}. An InvestoXpert certified advisor
                      for {formData.city} will reach out shortly on {formData.phone || "your phone"}.
                    </p>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="mt-6 rounded-md bg-[#E51A4B] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#c91440]"
                    >
                      Back to Homepage
                    </button>
                  </div>
                ) : (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#E51A4B]">
                      Free Property Advisory
                    </p>
                    <h3 className="mt-1 text-2xl font-semibold text-neutral-900">
                      {modal.subject || "Schedule a Free Consultation"}
                    </h3>
                    <p className="mt-1.5 text-sm text-neutral-600">
                      Speak with our RERA-certified investment advisors for personalized project
                      shortlisting and site visits.
                    </p>
                    <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-neutral-700">
                          Full Name
                        </label>
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Aarav Sharma"
                          className="w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#E51A4B]"
                        />
                      </div>
                      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-medium text-neutral-700">
                            Phone Number
                          </label>
                          <input
                            required
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+91 98800 83870"
                            className="w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#E51A4B]"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-medium text-neutral-700">
                            Preferred City
                          </label>
                          <select
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#E51A4B]"
                          >
                            <option>Gurgaon</option>
                            <option>Noida</option>
                            <option>Mumbai</option>
                            <option>Pune</option>
                            <option>Bangalore</option>
                            <option>Hyderabad</option>
                            <option>Kolkata</option>
                            <option>Dubai</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-neutral-700">
                          Notes (Optional)
                        </label>
                        <textarea
                          rows={2}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Budget, BHK preference, or investment goal..."
                          className="w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm outline-none focus:border-[#E51A4B]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E51A4B] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#c91440]"
                      >
                        <Calendar className="h-4 w-4" />
                        Confirm Free Consultation
                      </button>
                      <p className="flex items-center justify-center gap-1.5 text-xs text-neutral-500">
                        <Phone className="h-3.5 w-3.5 text-[#E51A4B]" />
                        Or call directly: +91 98800 83870
                      </p>
                    </form>
                  </div>
                )}
              </>
            )}

            {modal.type === "project" && (
              <div>
                <div className="mt-5 overflow-hidden rounded-xl">
                  <img
                    src={modal.project.image}
                    alt={modal.project.title}
                    className="h-48 w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#FCE4EB] px-3 py-1 text-xs font-semibold text-[#E51A4B]">
                    {modal.project.badge}
                  </span>
                  <span className="rounded-full border border-[#198838] px-3 py-0.5 text-xs font-medium text-[#198838]">
                    Increment Score: {modal.project.incrementScore}
                  </span>
                </div>
                <h3 className="mt-3 text-2xl font-semibold text-neutral-900">
                  {modal.project.title}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-600">
                  <MapPin className="h-4 w-4 text-[#E51A4B]" />
                  {modal.project.location}
                </p>
                <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl bg-neutral-50 p-3.5 text-xs">
                  <div>
                    <p className="text-neutral-500">Starting Price</p>
                    <p className="mt-0.5 font-semibold text-neutral-900">
                      {modal.project.price} Onwards
                    </p>
                  </div>
                  <div>
                    <p className="text-neutral-500">Configuration</p>
                    <p className="mt-0.5 font-semibold text-neutral-900">
                      {modal.project.config}
                    </p>
                  </div>
                  <div>
                    <p className="text-neutral-500">Timeline</p>
                    <p className="mt-0.5 font-semibold text-neutral-900">
                      {modal.project.possession.replace("Possession: ", "")}
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      openConsultation(`${modal.project.title} Brochure & Pricing`, modal.project.city)
                    }
                    className="flex-1 rounded-lg bg-[#E51A4B] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#c91440]"
                  >
                    Request Floor Plan & Pricing
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openConsultation(`Site Visit: ${modal.project.title}`, modal.project.city)
                    }
                    className="flex-1 rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-medium text-neutral-800 transition hover:bg-neutral-50"
                  >
                    Book Site Visit
                  </button>
                </div>
              </div>
            )}

            {modal.type === "insight" && (
              <div>
                <span className="inline-block rounded bg-[#E51A4B] px-3 py-1 text-xs font-medium text-white">
                  {modal.insight.tag}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-neutral-900">
                  {modal.insight.title}
                </h3>
                <p className="mt-1 text-xs text-neutral-500">
                  {modal.insight.publicationName} • {modal.insight.readTime}
                </p>
                <img
                  src={modal.insight.image}
                  alt={modal.insight.title}
                  className="mt-4 h-48 w-full rounded-xl object-cover"
                />
                <p className="mt-4 text-sm leading-relaxed text-neutral-700">
                  {modal.insight.fullSummary}
                </p>
                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => openConsultation(`Market Briefing: ${modal.insight.title}`)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#E51A4B] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#c91440]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Discuss With Research Desk
                  </button>
                </div>
              </div>
            )}

            {modal.type === "video" && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E51A4B]">
                  Homebuyer Story • {modal.testimonial.locationLabel}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-neutral-900">
                  {modal.testimonial.name.replace(/,$/, "")}
                </h3>
                <div className="relative mt-4 overflow-hidden rounded-xl bg-black">
                  <img
                    src={modal.testimonial.image}
                    alt={modal.testimonial.name}
                    className="h-56 w-full object-cover opacity-90"
                  />
                  <div className="absolute bottom-3 right-3 rounded bg-black/75 px-2.5 py-1 text-xs font-medium text-white">
                    {modal.testimonial.duration}
                  </div>
                </div>
                <blockquote className="mt-4 border-l-2 border-[#E51A4B] pl-3.5 text-sm italic text-neutral-700">
                  &ldquo;{modal.testimonial.quote}&rdquo;
                </blockquote>
                <p className="mt-2 text-xs font-medium text-neutral-500">
                  {modal.testimonial.subtitle}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </ConsultationContext.Provider>
  );
}
