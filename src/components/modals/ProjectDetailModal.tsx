"use client";

import { MapPin } from "lucide-react";
import type { PropertyProject } from "@/types/homepage";

interface ProjectDetailModalProps {
  project: PropertyProject;
  onRequestConsultation: (subject: string, city: string) => void;
}

export function ProjectDetailModal({
  project,
  onRequestConsultation,
}: ProjectDetailModalProps) {
  return (
    <div>
      <div className="mt-5 overflow-hidden rounded-xl">
        <img
          src={project.image}
          alt={project.title}
          className="h-48 w-full object-cover"
        />
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="rounded-full bg-[#FCE4EB] px-3 py-1 text-xs font-semibold text-[#E51A4B]">
          {project.badge}
        </span>
        <span className="rounded-full border border-[#198838] px-3 py-0.5 text-xs font-medium text-[#198838]">
          Increment Score: {project.incrementScore}
        </span>
      </div>
      <h3 className="mt-3 text-2xl font-semibold text-neutral-900">
        {project.title}
      </h3>
      <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-600">
        <MapPin className="h-4 w-4 text-[#E51A4B]" />
        {project.location}
      </p>
      <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl bg-neutral-50 p-3.5 text-xs">
        <div>
          <p className="text-neutral-500">Starting Price</p>
          <p className="mt-0.5 font-semibold text-neutral-900">
            {project.price} Onwards
          </p>
        </div>
        <div>
          <p className="text-neutral-500">Configuration</p>
          <p className="mt-0.5 font-semibold text-neutral-900">
            {project.config}
          </p>
        </div>
        <div>
          <p className="text-neutral-500">Timeline</p>
          <p className="mt-0.5 font-semibold text-neutral-900">
            {project.possession.replace("Possession: ", "")}
          </p>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={() =>
            onRequestConsultation(`${project.title} Brochure & Pricing`, project.city)
          }
          className="flex-1 rounded-lg bg-[#E51A4B] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#c91440]"
        >
          Request Floor Plan &amp; Pricing
        </button>
        <button
          type="button"
          onClick={() =>
            onRequestConsultation(`Site Visit: ${project.title}`, project.city)
          }
          className="flex-1 rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-medium text-neutral-800 transition hover:bg-neutral-50"
        >
          Book Site Visit
        </button>
      </div>
    </div>
  );
}
