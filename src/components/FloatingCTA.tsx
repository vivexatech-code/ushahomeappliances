"use client";

import React from "react";
import { Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function FloatingCTA() {
  return (
    <>
      {/* Desktop Floating Action Buttons (Bottom-Right) */}
      <aside
        aria-label="Quick Contact Actions"
        className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col gap-2.5 items-end pointer-events-auto"
      >
        {/* WhatsApp Button */}
        <a
          href={BUSINESS_INFO.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2.5 rounded-lg border border-emerald-500/30 shadow-md transition-colors duration-150 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-emerald-500"
          aria-label="Send inquiry on WhatsApp"
        >
          <WhatsAppIcon className="w-4 h-4 fill-white" />
          <div className="flex flex-col text-left">
            <span className="text-[11px] text-emerald-100 font-normal leading-tight">
              Direct message
            </span>
            <span className="text-xs font-semibold text-white leading-tight">
              WhatsApp Chat
            </span>
          </div>
        </a>

        {/* Direct Phone Call Button */}
        <a
          href={BUSINESS_INFO.telLink}
          className="group flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2.5 rounded-lg border border-slate-700/60 shadow-md transition-colors duration-150 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-slate-400"
          aria-label={`Call Varsha Home Appliances at ${BUSINESS_INFO.phone}`}
        >
          <Phone className="w-4 h-4 text-blue-400" />
          <div className="flex flex-col text-left">
            <span className="text-[11px] text-slate-300 font-normal leading-tight">
              Bhondsi technician
            </span>
            <span className="text-xs font-semibold text-white leading-tight">
              Call {BUSINESS_INFO.phoneFormatted}
            </span>
          </div>
        </a>
      </aside>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <nav
        aria-label="Mobile Quick Actions"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-t border-slate-200 px-3 py-2 shadow-lg flex items-center gap-2"
      >
        <a
          href={BUSINESS_INFO.telLink}
          className="flex-1 flex items-center justify-center gap-2 bg-slate-900 active:bg-slate-800 text-white py-2.5 px-3 rounded-lg text-xs font-medium transition-colors"
          aria-label={`Call ${BUSINESS_INFO.phone}`}
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Call Technician</span>
        </a>

        <a
          href={BUSINESS_INFO.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 active:bg-emerald-700 text-white py-2.5 px-3 rounded-lg text-xs font-medium transition-colors"
          aria-label="Chat on WhatsApp"
        >
          <WhatsAppIcon className="w-3.5 h-3.5 fill-white" />
          <span>WhatsApp</span>
        </a>
      </nav>
    </>
  );
}
