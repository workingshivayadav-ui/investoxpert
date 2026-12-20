"use client";

import { useConsultationModal } from "./ConsultationProvider";

export function Footer() {
  const { openConsultation } = useConsultationModal();

  return (
    <footer className="w-full bg-black py-16 text-white sm:py-20">
      <div className="mx-auto grid w-full max-w-[1220px] grid-cols-1 gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-5">
        {/* Column 1: Brand + About */}
        <div className="lg:col-span-4">
          <a href="#" aria-label="InvestoXpert Home" className="inline-block">
            <img
              src="/logos/investoxpert-logo.svg"
              alt="InvestoXpert - Redefining Realty"
              className="h-14 w-auto"
            />
          </a>
          <p className="mt-5 max-w-[300px] text-xs leading-relaxed text-white/85 sm:text-[13px]">
            InvestoXpert is one of the fastest growing companies in real estate arena
            offering comprehensive real estate solutions to fulfill myriad requirements
            of customers.
          </p>
        </div>

        {/* Column 2: Contact Info */}
        <div className="lg:col-span-4">
          <h3 className="text-base font-semibold text-white">Contact Us</h3>
          <div className="mt-4 space-y-3 text-xs leading-relaxed text-white/85 sm:text-[13px]">
            <p>
              C-67, 2nd Floor, Sector 63, Noida, Uttar
              <br />
              Pradesh 201301 (U.P)
            </p>
            <p>
              CALL US:{" "}
              <a href="tel:9880083870" className="transition hover:text-[#E51A4B]">
                9880083870
              </a>
            </p>
            <p>
              MAIL US:{" "}
              <a
                href="mailto:info@investoxpert.com"
                className="transition hover:text-[#E51A4B]"
              >
                info@investoxpert.com
              </a>
            </p>
          </div>
        </div>

        {/* Column 3: Quick Links */}
        <div className="lg:col-span-2">
          <h3 className="text-base font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-3 text-xs text-white/85 sm:text-[13px]">
            <li>
              <a href="#" className="transition hover:text-[#E51A4B]">
                Home
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={() => openConsultation("Careers at InvestoXpert")}
                className="cursor-pointer transition hover:text-[#E51A4B]"
              >
                Careers
              </button>
            </li>
            <li>
              <a href="#about-us" className="transition hover:text-[#E51A4B]">
                About Us
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={() => openConsultation("Contact InvestoXpert")}
                className="cursor-pointer transition hover:text-[#E51A4B]"
              >
                Contact Us
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Resources */}
        <div className="lg:col-span-2">
          <h3 className="text-base font-semibold text-white">Resources</h3>
          <ul className="mt-4 space-y-3 text-xs text-white/85 sm:text-[13px]">
            <li>
              <button
                type="button"
                onClick={() => openConsultation("Privacy Policy Inquiry")}
                className="cursor-pointer transition hover:text-[#E51A4B]"
              >
                Privacy Policy
              </button>
            </li>
            <li>
              <a href="#market-intelligence" className="transition hover:text-[#E51A4B]">
                Blog
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

