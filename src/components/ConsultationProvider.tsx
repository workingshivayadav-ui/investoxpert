"use client";

import React, { createContext, useContext, useState } from "react";
import type {
  ConsultationFormData,
  MarketInsight,
  ModalState,
  PropertyProject,
  VideoTestimonial,
} from "@/types/homepage";
import { ModalShell } from "./modals/ModalShell";
import { ConsultationModal } from "./modals/ConsultationModal";
import { ProjectDetailModal } from "./modals/ProjectDetailModal";
import { InsightDetailModal } from "./modals/InsightDetailModal";
import { VideoTestimonialModal } from "./modals/VideoTestimonialModal";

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
  const [formData, setFormData] = useState<ConsultationFormData>({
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

      <ModalShell isOpen={modal.type !== "closed"} onClose={closeModal}>
        {modal.type === "consultation" && (
          <ConsultationModal
            subject={modal.subject}
            submitted={submitted}
            formData={formData}
            onChangeForm={setFormData}
            onSubmit={handleSubmit}
            onClose={closeModal}
          />
        )}
        {modal.type === "project" && (
          <ProjectDetailModal
            project={modal.project}
            onRequestConsultation={openConsultation}
          />
        )}
        {modal.type === "insight" && (
          <InsightDetailModal
            insight={modal.insight}
            onDiscuss={(subject) => openConsultation(subject)}
          />
        )}
        {modal.type === "video" && (
          <VideoTestimonialModal testimonial={modal.testimonial} />
        )}
      </ModalShell>
    </ConsultationContext.Provider>
  );
}
