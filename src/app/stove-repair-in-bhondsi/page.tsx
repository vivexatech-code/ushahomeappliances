import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Phone,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BUSINESS_INFO } from "@/lib/constants";
import { generatePageMetadata, generateServiceSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallToActionBanner } from "@/components/CallToActionBanner";
import { FAQAccordion } from "@/components/FAQAccordion";
import { JsonLd } from "@/components/JsonLd";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = generatePageMetadata({
  title: "Gas Stove Repair in Bhondsi | Local Burner & Gas Leak Service",
  description:
    "Fast gas stove repair in Bhondsi, Haryana. Based on Maruti Kunj Road, we fix yellow flames, clogged brass burners, jammed knobs, and gas leaks.",
  path: "/stove-repair-in-bhondsi",
  keywords: [
    "Gas stove repair in Bhondsi",
    "Gas burner service Bhondsi",
    "Gas chulha repair Maruti Kunj Road",
    "Gas leak inspection Bhondsi",
    "LPG stove mechanic Bhondsi Haryana",
  ],
});

export default function StoveRepairBhondsiPage() {
  const serviceSchema = generateServiceSchema({
    name: "Gas Stove Repair in Bhondsi",
    description:
      "Doorstep gas stove repair, burner de-clogging, valve knob replacement, and gas leak testing in Bhondsi, Haryana directly from our Mayur Kunj workshop.",
    path: "/stove-repair-in-bhondsi",
  });

  const bhondsiStoveFaqs = [
    {
      question: "Can your technician repair my gas stove at my home in Bhondsi?",
      answer:
        "Yes, our technician carries diagnostic tools, cleaning pins, valve lubricants, and common replacement parts directly to your home in Bhondsi, Mayur Kunj, and nearby societies.",
    },
    {
      question: "Why does my stove flame suddenly burn with a weak yellow flame?",
      answer:
        "In Bhondsi homes using LPG cylinders, fine particulate sediment or accidental liquid spills (such as tea or milk boil-over) often block the brass jet orifice. Our technician clears these jets and adjusts the venturi air shutter to bring back a clean blue flame.",
    },
    {
      question: "Do you service glass-top as well as stainless steel gas stoves?",
      answer:
        "Yes, we service 2-burner, 3-burner, and 4-burner manual gas stoves with both toughened glass tops and stainless steel bodies from brands like Sunflame, Prestige, Glen, Pigeon, and Butterfly.",
    },
  ];

  return (
    <div>
      <JsonLd schema={serviceSchema} />
      <Breadcrumbs
        items={[
          { name: "Services", url: "/services" },
          { name: "Gas Stove Repair in Bhondsi", url: "/stove-repair-in-bhondsi" },
        ]}
      />

      <section className="relative bg-slate-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.services.stove.hero}
            alt="Gas Stove Repair in Bhondsi"
            fill
            priority
            className="object-cover object-center opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-blue-950/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-900/80 border border-white/15 text-slate-300 text-xs font-medium backdrop-blur-xs">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>Local service in Bhondsi (122102)</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Gas Stove Repair in Bhondsi
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Safe, reliable doorstep gas stove repair and burner servicing. Operating from Maruti Kunj Road, Bhondsi, we fix weak flames, gas leaks, and seized knobs.
            </p>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call Bhondsi Stove Service</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>WhatsApp Stove Inquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-6 text-slate-700 leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Safe & Dependable Gas Stove Servicing Across Bhondsi
              </h2>
              <p>
                In Bhondsi households, daily cooking is powered by LPG gas cylinders. Cooking Indian meals requires high heat and steady simmer control. When a burner starts smoking, producing a yellow flame that turns pots black, or emitting a slight gas odor, it compromises cooking efficiency and kitchen safety.
              </p>
              <p>
                Because our workshop is right at <strong>46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi</strong>, you do not have to wait days for a technician to travel from far-off cities. We provide rapid doorstep visits, inspect gas line joints with safety solutions, and thoroughly restore burner performance.
              </p>

              <div className="p-5 rounded-2xl bg-orange-50/70 border border-orange-200">
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  Gas Safety Always Comes First
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Every service visit includes testing the hose pipe integrity, checking nozzle clamps, and inspecting internal gas cock valves to ensure zero gas leakage before we complete the job.
                </p>
              </div>

              <h3 className="text-xl font-bold text-slate-900 pt-4">
                Common Stove Repairs We Undertake in Bhondsi:
              </h3>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Low Flame & Clogged Burners:</strong> De-scaling brass burner rings and clearing miniature gas nozzle jets.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Yellow Flame Correction:</strong> Calibrating the air-mixing venturi tube to ensure efficient blue flame combustion.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Jammed or Hard Knobs:</strong> Disassembling brass valve cores, degreasing spindles, and applying heat-resistant lubricant.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Leakage Inspection:</strong> Sealing joint leaks, replacing worn rubber seals, and testing with regulator pressure.</span>
                </li>
              </ul>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-xs">
                <Link
                  href="/stove-repair-service"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  ← Read Full Gas Stove Technical Guide
                </Link>
                <span className="text-slate-300">|</span>
                <Link
                  href="/home-appliance-repair-in-bhondsi"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  All Appliance Services in Bhondsi →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 overflow-hidden">
                <div className="relative h-44 -mx-6 -mt-6 mb-2 rounded-t-2xl overflow-hidden">
                  <Image
                    src={IMAGES.services.stove.detail}
                    alt="Gas Stove Repair Service in Bhondsi"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 350px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-bold text-white bg-slate-950/80 px-2.5 py-0.5 rounded backdrop-blur-xs">
                    Maruti Kunj Road Center
                  </span>
                </div>
                <span className="text-xs font-semibold text-slate-900 block">
                  Bhondsi Desk
                </span>
                <h3 className="text-lg font-semibold text-slate-900">
                  Request Stove Service
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Call our technician to coordinate a convenient visit to your home in Bhondsi or surrounding pockets.
                </p>
                <div className="space-y-2">
                  <a
                    href={BUSINESS_INFO.telLink}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs transition-colors duration-150 active:scale-[0.98]"
                  >
                    <Phone className="w-3.5 h-3.5 fill-current" />
                    <span>Call: {BUSINESS_INFO.phone}</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition-colors duration-150 active:scale-[0.98]"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>
                <div className="pt-3 border-t border-slate-200 text-xs text-slate-500 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Only one workshop: 46 Mayur Kunj, Bhondsi</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span>{BUSINESS_INFO.hours.general}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Bhondsi Gas Stove FAQs
            </h2>
            <p className="mt-2 text-slate-600 text-sm">
              Answers to common gas stove questions from residents in Bhondsi.
            </p>
          </div>
          <FAQAccordion faqs={bhondsiStoveFaqs} />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          serviceName="Gas Stove Repair in Bhondsi"
          subtitle="Call our local workshop on Maruti Kunj Road. We restore your gas stove safely and efficiently."
        />
      </div>
    </div>
  );
}
