import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  RotateCw,
  Wrench,
  Zap,
  Settings,
  Phone,
  ArrowRight,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BUSINESS_INFO } from "@/lib/constants";
import { generatePageMetadata, generateServiceSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallToActionBanner } from "@/components/CallToActionBanner";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ServiceProcess } from "@/components/ServiceProcess";
import { JsonLd } from "@/components/JsonLd";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = generatePageMetadata({
  title: "Mixer Grinder Repair & Jar Servicing in Bhondsi | Varsha Home Appliances",
  description:
    "Expert mixer grinder repair in Bhondsi. Motor servicing, carbon brush replacement, jar coupler renewal, blade sharpening, and electrical fault repair.",
  path: "/mixer-grinder-repair-service",
  keywords: [
    "Mixer grinder repair Bhondsi",
    "Mixie motor repair Maruti Kunj",
    "Mixer jar coupler repair Sohna",
    "Mixer blade repair Gurgaon",
    "Juicer mixer grinder technician Bhondsi",
    "Mixer grinder bush replacement Haryana",
  ],
});

export default function MixerGrinderRepairPage() {
  const serviceSchema = generateServiceSchema({
    name: "Mixer Grinder Repair & Service",
    description:
      "Reliable mixer grinder repair, universal motor overhaul, carbon brush replacement, jar coupler renewal, and bronze bushing replacement in Bhondsi, Haryana.",
    path: "/mixer-grinder-repair-service",
  });

  const mixerFaqs = [
    {
      question: "Why does my mixer grinder motor trip or stop with a red button pop?",
      answer:
        "The red push-button at the bottom of the mixer is an Overload Protector (OLP) switch. It automatically trips when the motor draws excessive current due to an overloaded jar, hard ingredients, or worn internal motor bearings. If it trips repeatedly even on light load, the OLP switch or motor winding requires servicing.",
    },
    {
      question: "Why is water or chutney leaking from the bottom of my mixer jar?",
      answer:
        "Jar leakage is caused by a worn bronze bush or damaged rubber oil seal around the central blade shaft. When liquid seeps past the seal, it drips directly onto the motor drive coupler, causing rust and electrical shorts. We replace worn bushings and press-fit new oil seals.",
    },
    {
      question: "Can worn-out rubber or nylon jar couplers be replaced?",
      answer:
        "Yes, coupler teeth wear down over time, especially if jars are mounted or lifted while the motor is still spinning. We carry top-mounted motor couplers and bottom jar couplers for all major brands, replacing them on-site.",
    },
    {
      question: "What causes a burning electrical smell or sparks inside the mixer?",
      answer:
        "A burning smell or visible sparking through the ventilation grill usually indicates worn carbon brushes, commutator pitting, or partial short-circuiting in the copper field coils. Our technician tests armature continuity, cleans the commutator bar, and installs fresh carbon brushes.",
    },
  ];

  const mixerFaults = [
    {
      title: "Motor Tripping Repeatedly (OLP Trip)",
      cause: "Motor overload, internal bearing friction, or degraded overload circuit breaker.",
      fix: "Bushing lubrication, motor armature resistance testing, and OLP switch renewal.",
    },
    {
      title: "Jar Coupler Teeth Stripped",
      cause: "Mounting the jar while motor is rotating or heavy resistance inside the jar.",
      fix: "Removal of damaged coupler and installation of heavy-duty nylon replacement coupler.",
    },
    {
      title: "Jar Base Liquid Leakage",
      cause: "Eroded bronze bush and hardened rubber gasket allowing liquids to escape.",
      fix: "Bush replacement using hydraulic press, stainless steel shaft re-polishing, and fresh seals.",
    },
    {
      title: "Burning Smell & Heavy Sparking",
      cause: "Carbon brushes worn down to the brass springs or commutator copper bar buildup.",
      fix: "Carbon brush renewal, commutator resurfacing, and motor air-vent clearing.",
    },
    {
      title: "Jammed / Stiff Jar Blade",
      cause: "Spilled food drying around center shaft or mineral deposits from washing.",
      fix: "Blade assembly disassembly, shaft de-scaling, and food-grade oil lubrication.",
    },
    {
      title: "Rotary Speed Switch Not Responding",
      cause: "Burned rotary switch contacts (Pulse / 1 / 2 / 3 speed selector).",
      fix: "Switch replacement, wire terminal crimping, and voltage supply verification.",
    },
  ];

  const relatedServices = [
    {
      title: "Kitchen Chimney Repair",
      path: "/chimney-repair-service",
      image: IMAGES.services.chimney.card,
      desc: "Suction blower restoration and deep filter degreasing.",
    },
    {
      title: "Gas Stove Repair & Service",
      path: "/stove-repair-service",
      image: IMAGES.services.stove.card,
      desc: "Brass burner cleaning, gas leak detection, and blue flame tuning.",
    },
    {
      title: "Built-in Gas Hob Repair",
      path: "/hob-repair-service",
      image: IMAGES.services.hob.card,
      desc: "Auto-ignition pulse unit replacement and flame sensor tuning.",
    },
  ];

  return (
    <div>
      <JsonLd schema={serviceSchema} />
      <Breadcrumbs
        items={[
          { name: "Services", url: "/services" },
          { name: "Mixer Grinder Repair & Service", url: "/mixer-grinder-repair-service" },
        ]}
      />

      {/* Hero Banner with Rich Appliance Image */}
      <section className="relative bg-slate-950 text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.services.mixer.hero}
            alt="Mixer grinder motor repair and jar servicing"
            fill
            priority
            className="object-cover object-center opacity-35"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-blue-950/70" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-900/80 border border-white/15 text-slate-300 text-xs font-medium backdrop-blur-xs">
              <RotateCw className="w-3.5 h-3.5 text-blue-400" />
              <span>Universal motor & jar specialists</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Mixer Grinder Repair & Servicing
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Dependable repairs for kitchen mixer grinders, juicer mixers, and heavy-duty wet/dry grinders. Motor overhauls, jar coupler replacements, and blade fixes in Bhondsi, Maruti Kunj, and nearby areas.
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

      {/* Visual Split Layout */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6 text-slate-700 leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 leading-tight">
                Precision Servicing for High-Torque Grinding Appliances
              </h2>
              <p>
                The kitchen mixer grinder is one of the hardest-working motor-driven appliances in any Indian home. Operating at speeds between 18,000 and 22,000 RPM, universal motors generate considerable internal heat and rotational friction while grinding tough spices, pulses, and batters.
              </p>
              <p>
                When a jar leak is neglected, corrosive liquids seep through the drive coupler directly onto the motor shaft, accelerating bearing wear and causing electrical shorts. Our technician carries specialized puller tools, replacement couplers, bronze bushings, and carbon brushes for fast resolution.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-semibold text-slate-900 text-sm">
                    <Zap className="w-4 h-4 text-amber-500" />
                    <span>Motor & Carbon Brush Care</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Replacing worn-down carbon brushes, cleaning copper commutator bars, and testing stator coil winding resistance.
                  </p>
                </div>

                <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-semibold text-slate-900 text-sm">
                    <RotateCw className="w-4 h-4 text-blue-600" />
                    <span>Drive Coupler Renewal</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Replacing stripped or rounded drive teeth on both the motor base unit and individual stainless steel grinding jars.
                  </p>
                </div>

                <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-semibold text-slate-900 text-sm">
                    <Settings className="w-4 h-4 text-emerald-600" />
                    <span>Jar Bush & Shaft Overhauls</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Fitting new sintered bronze bushings, installing durable oil seals, and stopping liquid leakage at the jar base.
                  </p>
                </div>

                <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-semibold text-slate-900 text-sm">
                    <Wrench className="w-4 h-4 text-slate-700" />
                    <span>Blade Balancing & Alignment</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Aligning dry grinding, wet grinding, and chutney blades to restore rapid cutting and consistent texture.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Image Composition */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-slate-200 shadow-2xs">
                <Image
                  src={IMAGES.services.mixer.detail}
                  alt="Mixer grinder jar maintenance and motor servicing"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                <span className="font-semibold text-slate-900 block">
                  Supported Brands
                </span>
                <p className="text-slate-600 leading-relaxed font-normal">
                  Servicing Philips, Preethi, Sujata, Bajaj, Butterfly, Maharaja Whiteline, and Morphy Richards.
                </p>
                <a
                  href={BUSINESS_INFO.telLink}
                  className="inline-flex items-center gap-1.5 font-medium text-slate-900 hover:underline pt-0.5"
                >
                  <span>Call technician: {BUSINESS_INFO.phoneFormatted}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Common Mixer Faults */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Common Mixer Grinder Faults & Technical Fixes
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base font-normal">
              Learn how we resolve motor tripping, burning smells, and jar coupler slippage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {mixerFaults.map((fault) => (
              <div
                key={fault.title}
                className="p-5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors duration-150 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-900 text-sm">{fault.title}</h3>
                  <span className="text-[11px] font-mono font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-sm">
                    Mixer fault
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  <strong className="text-slate-800">Primary Cause:</strong> {fault.cause}
                </p>
                <p className="text-xs text-blue-700 font-medium pt-1 border-t border-slate-100">
                  <strong className="text-blue-900">Technical Fix:</strong> {fault.fix}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-slate-500">
              Need local service in Bhondsi? Visit our location page:{" "}
              <Link
                href="/mixer-grinder-repair-in-bhondsi"
                className="text-blue-600 font-medium hover:underline"
              >
                Mixer Grinder Repair in Bhondsi, Haryana →
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Service Process */}
      <ServiceProcess />

      {/* Related Services */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Other Kitchen Appliance Services
            </h2>
            <p className="mt-2 text-slate-600 text-sm font-normal">
              We also service kitchen chimneys, gas stoves, and built-in hobs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <div
                key={rel.title}
                className="group rounded-xl border border-slate-200 overflow-hidden bg-white hover:border-slate-300 hover:shadow-xs transition-all duration-150 flex flex-col justify-between"
              >
                <Link href={rel.path} className="block focus:outline-none">
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <Image
                      src={rel.image}
                      alt={rel.title}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5 space-y-1.5">
                    <h3 className="font-semibold text-slate-900 text-sm group-hover:text-blue-600 transition-colors">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {rel.desc}
                    </p>
                  </div>
                </Link>

                <div className="p-5 pt-2 border-t border-slate-100 space-y-2">
                  <a
                    href={BUSINESS_INFO.telLink}
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs transition-colors duration-150 active:scale-[0.98] shadow-2xs"
                  >
                    <Phone className="w-3.5 h-3.5 fill-current" />
                    <span>Book Now</span>
                  </a>
                  <div className="text-center">
                    <Link
                      href={rel.path}
                      className="text-[11px] font-medium text-slate-500 hover:text-blue-600 transition-colors inline-flex items-center gap-1"
                    >
                      <span>View details</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Mixer Grinder FAQs
            </h2>
            <p className="mt-2 text-slate-600 text-sm font-normal">
              Answers regarding motor tripping, coupler replacement, and jar leakage repairs.
            </p>
          </div>

          <FAQAccordion faqs={mixerFaqs} />
        </div>
      </section>

      {/* CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          serviceName="Mixer Grinder Repair"
          subtitle="Call our Bhondsi center or message us on WhatsApp. We repair jammed jars, burnt carbon brushes, and coupler slippage."
          bgImage={IMAGES.services.mixer.hero}
        />
      </div>
    </div>
  );
}
