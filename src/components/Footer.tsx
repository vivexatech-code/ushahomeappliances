import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MapPin,
  Clock,
  Wrench,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Wind,
  Flame,
  RotateCw,
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-24 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-800/80">
          {/* Brand Info & Single Location Notice - 4 cols */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-lg bg-white p-1 flex items-center justify-center shadow-xs">
                <Image
                  src="/logo.png"
                  alt="Varsha Home Appliances Logo"
                  width={36}
                  height={36}
                  className="object-contain w-full h-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-semibold tracking-tight text-white leading-none">
                  VARSHA
                </span>
                <span className="text-xs text-slate-400 font-medium mt-0.5">
                  Home Appliances
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed font-normal">
              Specialized doorstep repair and maintenance for kitchen chimneys, gas stoves, built-in hobs, and mixer grinders across Bhondsi, Maruti Kunj, Sohna, and southern Gurgaon.
            </p>

            <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-xs text-slate-300 space-y-1">
              <div className="flex items-center gap-2 font-medium text-slate-200">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Single verified workshop</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                46 Mayur Kunj, Maruti Kunj Road, Bhondsi, Haryana – 122102.
              </p>
            </div>
          </div>

          {/* Primary Services Links - 3 cols */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-slate-200 mb-3.5 flex items-center gap-2">
              <span>Appliance services</span>
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/chimney-repair-service"
                  className="hover:text-blue-400 transition-colors flex items-center gap-2.5 text-slate-300 group"
                >
                  <Wind className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors shrink-0" />
                  <span>Chimney Repair & Service</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/stove-repair-service"
                  className="hover:text-blue-400 transition-colors flex items-center gap-2.5 text-slate-300 group"
                >
                  <Flame className="w-4 h-4 text-slate-500 group-hover:text-orange-400 transition-colors shrink-0" />
                  <span>Gas Stove Repair & Service</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/hob-repair-service"
                  className="hover:text-blue-400 transition-colors flex items-center gap-2.5 text-slate-300 group"
                >
                  <Wrench className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors shrink-0" />
                  <span>Gas Hob Repair & Service</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/mixer-grinder-repair-service"
                  className="hover:text-blue-400 transition-colors flex items-center gap-2.5 text-slate-300 group"
                >
                  <RotateCw className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors shrink-0" />
                  <span>Mixer Grinder Repair & Service</span>
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  href="/services"
                  className="text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Explore all services overview</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Local Service Areas - 2 cols */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-slate-200 mb-3.5">
              Service coverage
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {BUSINESS_INFO.serviceAreas.map((area) => (
                <li key={area.name}>
                  <Link
                    href={area.path}
                    className="hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-slate-600 group-hover:text-slate-300 transition-colors shrink-0" />
                    <span>{area.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-3 border-t border-slate-800 space-y-1.5">
              <Link
                href="/faq"
                className="text-xs text-slate-400 hover:text-slate-200 transition-colors block"
              >
                Service FAQs
              </Link>
              <Link
                href="/sitemap"
                className="text-xs text-slate-400 hover:text-slate-200 transition-colors block"
              >
                HTML Sitemap
              </Link>
            </div>
          </div>

          {/* Contact Details & Official Address - 3 cols */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-slate-200 mb-3.5">
              Direct contact & address
            </h3>
            <div className="space-y-3.5 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                <address className="not-italic text-xs leading-relaxed text-slate-300">
                  <span className="font-bold text-white block">Only One Company:</span>
                  46, Mayur Kunj, Near CD School,<br />
                  Maruti Kunj Road, Bhondsi,<br />
                  Haryana – 122102, India.
                </address>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a
                  href={BUSINESS_INFO.telLink}
                  className="text-white hover:text-blue-300 font-bold tracking-wide text-xs sm:text-sm"
                >
                  {BUSINESS_INFO.phoneFormatted}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={BUSINESS_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] hover:text-emerald-300 font-semibold text-xs"
                >
                  WhatsApp: {BUSINESS_INFO.phoneFormatted}
                </a>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-slate-400 pt-1">
                <Clock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-300">{BUSINESS_INFO.hours.general}</p>
                  <p className="text-slate-500 text-[11px]">{BUSINESS_INFO.hours.sunday}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Legal and Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © 2026 {BUSINESS_INFO.name}. All rights reserved. Professional kitchen appliance repair services.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-slate-300 transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/sitemap" className="hover:text-slate-300 transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
