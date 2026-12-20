"use client";

import { Building2, Clock, Handshake, Mail, MapPin, Phone, Users } from "lucide-react";
import type { OfficeLocation } from "@/types/homepage";
import { useConsultationModal } from "./ConsultationProvider";

interface OurPresenceProps {
  offices: OfficeLocation[];
}

export function OurPresence({ offices }: OurPresenceProps) {
  const { openConsultation } = useConsultationModal();

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 lg:px-5">
        {/* Header Row */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[#E51A4B] sm:text-sm">
              OUR PRESENCE
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#111111] sm:text-[28px] lg:text-[30px]">
              Across Cities. United by Expertise.
            </h2>
          </div>

          <p className="max-w-[470px] text-xs leading-relaxed text-[#8D8D8D] sm:text-[13px]">
            Our growing presence across India allows us to deliver local market insights
            and personalized support wherever your real estate journey takes you.
          </p>
        </div>

        {/* 8-Card Presence Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {offices.map((office) => (
            <article
              key={office.id}
              className="group flex flex-col overflow-hidden rounded-[12px] border border-[#EFEFEF] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.07)] transition hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.11)]"
            >
              {/* Top City Photo */}
              <div className="relative h-[156px] w-full overflow-hidden bg-neutral-200">
                <img
                  src={office.image}
                  alt={office.city}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-[6px] bg-[#E51A4B] px-3.5 py-1.5 text-[10.5px] font-medium leading-none text-white shadow-sm">
                  {office.type}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="text-[16px] font-semibold text-[#111111]">
                    {office.city}
                  </h3>

                  <ul className="mt-3 space-y-2 text-[10.5px] leading-snug text-[#717171]">
                    <li className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111111]" />
                      <span className="line-clamp-3">{office.address}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#111111]" />
                      <span>{office.hours}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#111111]" />
                      <a
                        href={`tel:${office.phone.replace(/\s+/g, "")}`}
                        className="hover:text-[#E51A4B]"
                      >
                        {office.phone}
                      </a>
                    </li>
                    <li className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#111111]" />
                      <a
                        href={`mailto:${office.email}`}
                        className="hover:text-[#E51A4B]"
                      >
                        {office.email}
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      office.mapsQuery
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-[4px] border border-[#D9D9D9] bg-white px-2 text-[10px] font-medium text-[#111111] transition hover:border-[#111111]"
                  >
                    <span>View On Maps</span>
                    <MapPin className="h-3 w-3 shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      openConsultation(`Appointment at ${office.city}`, office.city)
                    }
                    className="flex h-8 cursor-pointer items-center justify-center whitespace-nowrap rounded-[4px] bg-[#E51A4B] px-2 text-[10px] font-medium text-white transition hover:bg-[#c91440]"
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Burgundy Gradient Stats Banner */}
        <div
          className="mt-10 rounded-[14px] px-6 py-7 text-white shadow-lg sm:px-10"
          style={{
            background: "linear-gradient(90deg, #1C0309 0%, #820F2B 50%, #1C0309 100%)",
          }}
        >
          <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-2 sm:gap-6 sm:divide-y-0 lg:grid-cols-4 lg:gap-0">
            <div className="flex items-center gap-4 pb-5 sm:pb-0 lg:border-r lg:border-white/25 lg:pr-6">
              <Building2 className="h-10 w-10 shrink-0 text-white" strokeWidth={1.6} />
              <div>
                <p className="text-2xl font-semibold leading-none sm:text-[30px]">8</p>
                <p className="mt-1 text-xs font-medium text-white">Experience Centres</p>
                <p className="text-[10.5px] text-white/75">Across India&apos;s key markets</p>
              </div>
            </div>

            <div className="flex items-center gap-4 py-5 sm:py-0 lg:border-r lg:border-white/25 lg:px-6">
              <Users className="h-10 w-10 shrink-0 text-white" strokeWidth={1.6} />
              <div>
                <p className="text-2xl font-semibold leading-none sm:text-[30px]">200+</p>
                <p className="mt-1 text-xs font-medium text-white">Investment Advisors</p>
                <p className="text-[10.5px] text-white/75">Certified real estate experts</p>
              </div>
            </div>

            <div className="flex items-center gap-4 py-5 sm:py-0 lg:border-r lg:border-white/25 lg:px-6">
              <Handshake className="h-10 w-10 shrink-0 text-white" strokeWidth={1.6} />
              <div>
                <p className="text-2xl font-semibold leading-none sm:text-[30px]">5,000+</p>
                <p className="mt-1 text-xs font-medium text-white">Client Meetings</p>
                <p className="text-[10.5px] text-white/75">Successful consultations</p>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-5 sm:pt-0 lg:pl-6">
              <MapPin className="h-10 w-10 shrink-0 text-white" strokeWidth={1.6} />
              <div>
                <p className="text-sm font-semibold text-white">Pan India Presence</p>
                <p className="mt-1 text-[11px] leading-snug text-white/80">
                  Strong footprint. Local expertise.
                  <br />
                  National reach.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
