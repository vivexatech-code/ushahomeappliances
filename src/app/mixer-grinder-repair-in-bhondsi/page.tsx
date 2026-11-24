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
  title: "Mixer Grinder Repair in Bhondsi | Motor & Jar Service",
  description:
    "Reliable mixer grinder repair in Bhondsi, Haryana. Motor servicing, jar coupler replacement, blade repair, and carbon brush fixes on Maruti Kunj Road.",
  path: "/mixer-grinder-repair-in-bhondsi",
  keywords: [
    "Mixer grinder repair in Bhondsi",
    "Mixie motor repair Bhondsi Haryana",
    "Mixer jar coupler Bhondsi",
    "Mixer blade repair Mayur Kunj",
    "Mixer repair shop Maruti Kunj Road",
  ],
});

export default function MixerGrinderRepairBhondsiPage() {
  const serviceSchema = generateServiceSchema({
    name: "Mixer Grinder Repair in Bhondsi",
    description:
      "Expert mixer grinder repair, universal motor overhaul, carbon brush replacement, and jar bush servicing in Bhondsi, Haryana at our Mayur Kunj workshop.",
    path: "/mixer-grinder-repair-in-bhondsi",
  });

  const bhondsiMixerFaqs = [
    {
      question: "Can I drop off my mixer grinder at your workshop in Bhondsi?",
      answer:
        "Yes, our workshop is located at 46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi. You can bring your mixer and jars directly, or request a doorstep pickup/service visit by calling ahead.",
    },
    {
      question: "Do you have spare jar couplers for popular mixer brands in Bhondsi?",
      answer:
        "Yes, we keep replacement couplers in stock for major Indian mixer brands including Philips, Preethi, Sujata, Bajaj, Butterfly, and Maharaja Whiteline.",
    },
    {
      question: "How long does a typical mixer grinder motor overhaul take?",
      answer:
        "Standard repairs such as coupler replacements, carbon brush renewals, or jar bushing replacements are typically completed within the same day once diagnosed.",
    },
  ];

  return (
    <div>
      <JsonLd schema={serviceSchema} />
      <Breadcrumbs
        items={[
          { name: "Services", url: "/services" },
          { name: "Mixer Grinder Repair in Bhondsi", url: "/mixer-grinder-repair-in-bhondsi" },
        ]}
      />

      <section className="relative bg-slate-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.services.mixer.hero}
            alt="Mixer Grinder Repair in Bhondsi"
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
              Mixer Grinder Repair in Bhondsi
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Fast, reliable mixer grinder repairs. Based right in Mayur Kunj on Maruti Kunj Road, Bhondsi, we fix tripped motors, broken couplers, and leaking jar bushings.
            </p>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call Mixer Technician</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>WhatsApp Mixer Inquiry</span>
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
                Direct Mixer Grinder Servicing for Bhondsi Residents
              </h2>
              <p>
                In Indian kitchens, the mixer grinder is indispensable for preparing fresh chutneys, grinding whole dry spices, and blending batters. When an overloaded motor stops spinning or liquid starts dripping from the jar onto the motor coupling, you need dependable service without delays.
              </p>
              <p>
                Because our workshop is physically based at <strong>46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi</strong>, you have direct local access. Whether you want our technician to visit your home for a multi-appliance check or you prefer to drop off your mixer at our workshop, we provide honest, skilled motor diagnostics.
              </p>

              <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  Avoid Ruining the Motor with Leaking Jars
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  A leaking jar bush allows salty water, spices, or batter to drip directly onto the central motor shaft. Over time, this corrodes the motor armature bearings and causes expensive motor burnout. We replace degraded bushings and seals before the motor suffers permanent damage.
                </p>
              </div>

              <h3 className="text-xl font-bold text-slate-900 pt-4">
                What We Repair on Mixer Grinders:
              </h3>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Overload Trip Switch:</strong> Replacing faulty red reset switches that pop open continuously under light loads.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Coupler Replacement:</strong> Replacing rounded, stripped, or cracked rubber and nylon drive teeth.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Carbon Brush Renewal:</strong> Eliminating electrical burning odors and heavy sparking around the motor commutator.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Jar Bushing & Blade Tightening:</strong> Press-fitting new sintered bronze bushings and balancing stainless steel blades.</span>
                </li>
              </ul>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-xs">
                <Link
                  href="/mixer-grinder-repair-service"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  ← Read Comprehensive Mixer Grinder Technical Guide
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
                    src={IMAGES.services.mixer.detail}
                    alt="Mixer Grinder Repair Service in Bhondsi"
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
                  Request Mixer Service
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Call our technician or send a WhatsApp message describing your mixer grinder symptoms.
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
                    <span>Workshop address: 46 Mayur Kunj, Bhondsi</span>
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
              Bhondsi Mixer Grinder FAQs
            </h2>
            <p className="mt-2 text-slate-600 text-sm">
              Answers regarding mixer motor repairs, jar coupler parts, and service availability in Bhondsi.
            </p>
          </div>
          <FAQAccordion faqs={bhondsiMixerFaqs} />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          serviceName="Mixer Grinder Repair in Bhondsi"
          subtitle="Call our workshop at 46 Mayur Kunj on Maruti Kunj Road. We inspect your mixer motor, couplers, and jars."
        />
      </div>
    </div>
  );
}
