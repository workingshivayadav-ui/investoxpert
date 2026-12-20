"use client";

import React from "react";
import { Calendar, CheckCircle2, Phone } from "lucide-react";
import type { ConsultationFormData } from "@/types/homepage";

interface ConsultationModalProps {
  subject?: string;
  submitted: boolean;
  formData: ConsultationFormData;
  onChangeForm: (next: ConsultationFormData) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

export function ConsultationModal({
  subject,
  submitted,
  formData,
  onChangeForm,
  onSubmit,
  onClose,
}: ConsultationModalProps) {
  if (submitted) {
    return (
      <div className="py-6 text-center">
        <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-[#198838]" />
        <h3 className="text-xl font-semibold text-neutral-900">
          Consultation Request Received
        </h3>
        <p className="mt-2 text-sm text-neutral-600">
          Thank you, {formData.name || "Investor"}. An InvestoXpert certified advisor for{" "}
          {formData.city} will reach out shortly on {formData.phone || "your phone"}.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 rounded-md bg-[#E51A4B] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#c91440]"
        >
          Back to Homepage
        </button>
      </div>
    );
  }

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-[#E51A4B]">
        Free Property Advisory
      </p>
      <h3 className="mt-1 text-2xl font-semibold text-neutral-900">
        {subject || "Schedule a Free Consultation"}
      </h3>
      <p className="mt-1.5 text-sm text-neutral-600">
        Speak with our RERA-certified investment advisors for personalized project
        shortlisting and site visits.
      </p>
      <form onSubmit={onSubmit} className="mt-5 space-y-3.5">
        <div>
          <label className="mb-1 block text-xs font-medium text-neutral-700">
            Full Name
          </label>
          <input
            required
            type="text"
            value={formData.name}
            onChange={(e) => onChangeForm({ ...formData, name: e.target.value })}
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
              onChange={(e) => onChangeForm({ ...formData, phone: e.target.value })}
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
              onChange={(e) => onChangeForm({ ...formData, city: e.target.value })}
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
            onChange={(e) => onChangeForm({ ...formData, message: e.target.value })}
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
  );
}
