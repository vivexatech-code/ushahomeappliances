import React from "react";
import Image from "next/image";
import { ShieldCheck, MapPin, Wrench, MessageSquare, Flame, CheckCircle2, Phone, Clock } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BUSINESS_INFO } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

export function WhyChooseUs() {
  const points = [
    {
      title: "Real Local Presence in Bhondsi",
      description: "Operating from Maruti Kunj Road, Bhondsi. No remote call centers, lead bidding portals, or subcontracted third parties.",
      icon: MapPin,
    },
    {
      title: "Specialized Kitchen Equipment",
      description: "Laser focus on kitchen chimneys, gas stoves, built-in hobs, and mixer grinders rather than unrelated commercial electronics.",
      icon: Wrench,
    },
    {
      title: "Direct Technician Communication",
      description: "Speak directly with the experienced technician who diagnoses symptoms, explains options, and performs the repair.",
      icon: MessageSquare,
    },
    {
      title: "Root-Cause Technical Diagnostics",
      description: "We inspect mechanical bearings, universal motor windings, capacitors, and gas valves to solve the actual fault.",
      icon: ShieldCheck,
    },
    {
      title: "Rigorous Safety Verification",
      description: "Every gas stove, hob, and chimney repair includes joint-pressure leak testing, airflow validation, and operational testing.",
      icon: Flame,
    },
    {
      title: "Doorstep Service Visits",
      description: "Technician arrives equipped with testing instruments and common replacement spares across Bhondsi and nearby areas.",
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Workshop Visual & Direct Presence */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-2xs">
              <Image
                src={IMAGES.sections.whyChooseUs}
                alt="Appliance technician performing diagnostic checks"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>

            {/* Quiet Workshop Information Box */}
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-900 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Single registered workshop</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                46 Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi, Haryana – 122102.
              </p>
              <div className="pt-2 flex items-center justify-between text-slate-500 border-t border-slate-200">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Mon – Sat: 9:00 AM – 8:00 PM</span>
                </span>
                <a
                  href={BUSINESS_INFO.telLink}
                  className="text-slate-900 font-medium hover:underline"
                >
                  {BUSINESS_INFO.phoneFormatted}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Values & Service Standards */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-medium text-slate-500 block mb-2">
                Service standards
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 leading-tight">
                Honest Diagnostics & Safe Doorstep Repairs
              </h2>
              <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
                We handle kitchen chimneys, gas stoves, built-in hobs, and mixer grinders with technical precision, verified parts, and safety checks without third-party aggregators.
              </p>
            </div>

            {/* Grid of 6 Key Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {points.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.title}
                    className="p-4 rounded-lg border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-slate-300 transition-colors duration-150 space-y-2"
                  >
                    <div className="w-7 h-7 rounded-md bg-white border border-slate-200 text-slate-700 flex items-center justify-center">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <h3 className="font-semibold text-slate-900 text-sm leading-snug">
                      {point.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {point.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Direct Action CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BUSINESS_INFO.phoneFormatted}</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-4 h-4 fill-white" />
                <span>WhatsApp Message</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
