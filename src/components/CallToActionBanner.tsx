import React from "react";
import Image from "next/image";
import { Phone, Clock, ShieldCheck, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

interface CallToActionBannerProps {
  title?: string;
  subtitle?: string;
  serviceName?: string;
  bgImage?: string;
}

export function CallToActionBanner({
  title,
  subtitle,
  serviceName,
  bgImage,
}: CallToActionBannerProps) {
  const displayTitle =
    title ||
    (serviceName
      ? `Need Expert ${serviceName}?`
      : "Need Professional Appliance Repair in Bhondsi?");

  const displaySubtitle =
    subtitle ||
    "Speak directly with our service technician. We assess your appliance symptoms and coordinate a prompt doorstep inspection across Bhondsi and nearby areas.";

  const imageSrc = bgImage || IMAGES.sections.ctaBanner;

  return (
    <section className="relative rounded-xl overflow-hidden my-12 border border-slate-800 bg-slate-950 text-white shadow-xs">
      {/* Background Image with Dark Gradient Scrim */}
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt="Kitchen appliance repair service background"
          fill
          className="object-cover object-center opacity-25"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/70" />
      </div>

      <div className="relative z-10 max-w-4xl p-6 sm:p-10 lg:p-12 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 text-slate-300 text-xs font-normal border border-white/10">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span>Direct helpline • Mon – Sat 9:00 AM – 8:00 PM</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-tight">
          {displayTitle}
        </h2>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
          {displaySubtitle}
        </p>

        {/* CTA Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={BUSINESS_INFO.telLink}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg text-sm transition-colors duration-150 active:scale-[0.98]"
            aria-label={`Call ${BUSINESS_INFO.phoneFormatted}`}
          >
            <Phone className="w-4 h-4 fill-current" />
            <span>Call {BUSINESS_INFO.phoneFormatted}</span>
          </a>

          <a
            href={BUSINESS_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg text-sm transition-colors duration-150 active:scale-[0.98]"
            aria-label="Message via WhatsApp"
          >
            <WhatsAppIcon className="w-4 h-4 fill-white" />
            <span>Message on WhatsApp</span>
          </a>
        </div>

        {/* Workshop Location & Hours Tag */}
        <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>46 Mayur Kunj, Maruti Kunj Road, Bhondsi</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Single verified company</span>
          </div>
        </div>
      </div>
    </section>
  );
}
