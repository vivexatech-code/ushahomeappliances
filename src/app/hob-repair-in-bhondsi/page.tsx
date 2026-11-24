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
  title: "Gas Hob Repair in Bhondsi | Auto-Ignition & Hob Burner Service",
  description:
    "Expert built-in gas hob repair in Bhondsi, Haryana. Based on Maruti Kunj Road, we fix non-sparking ignitions, burner flame cutoffs, and glass hob issues.",
  path: "/hob-repair-in-bhondsi",
  keywords: [
    "Gas hob repair in Bhondsi",
    "Built in hob repair Bhondsi Haryana",
    "Hob auto ignition repair Mayur Kunj",
    "Kitchen hob technician Bhondsi",
    "Gas hob spark repair Maruti Kunj Road",
  ],
});

export default function HobRepairBhondsiPage() {
  const serviceSchema = generateServiceSchema({
    name: "Gas Hob Repair in Bhondsi",
    description:
      "Specialized doorstep built-in gas hob repair in Bhondsi, Haryana. Electronic spark generator repair, thermocouple testing, and burner restoration from our Mayur Kunj center.",
    path: "/hob-repair-in-bhondsi",
  });

  const bhondsiHobFaqs = [
    {
      question: "Do you repair built-in hobs installed in modern kitchen slabs in Bhondsi?",
      answer:
        "Yes, we service built-in hobs cut into granite and quartz countertops without damaging surrounding woodwork or countertops. We carefully lift and service internal microswitches and gas manifolds.",
    },
    {
      question: "Why does my hob spark keep clicking after cleaning?",
      answer:
        "Water or liquid soap seeps down the control knob collars during slab cleaning, bridging the electrical microswitch contacts. Our technician removes the switches, dries out the circuitry, and checks insulation.",
    },
    {
      question: "Do you service Italian Sabaf burner hobs in Bhondsi?",
      answer:
        "Yes, we service hobs with Sabaf and European style brass burners from brands like Faber, Glen, Kaff, Bosch, Hindware, and Hafele.",
    },
  ];

  return (
    <div>
      <JsonLd schema={serviceSchema} />
      <Breadcrumbs
        items={[
          { name: "Services", url: "/services" },
          { name: "Gas Hob Repair in Bhondsi", url: "/hob-repair-in-bhondsi" },
        ]}
      />

      <section className="relative bg-slate-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.services.hob.hero}
            alt="Gas Hob Repair in Bhondsi"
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
              Gas Hob Repair in Bhondsi
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Specialized doorstep service for built-in kitchen hobs. Located at Mayur Kunj on Maruti Kunj Road, we repair spark generators, burner flame drops, and microswitches.
            </p>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call Hob Technician</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>WhatsApp Hob Inquiry</span>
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
                Specialized Care for Built-in Kitchen Hobs in Bhondsi
              </h2>
              <p>
                Many newer homes, independent villas, and renovated builder floors in Bhondsi now feature elegant built-in gas hobs integrated directly into granite countertops. While built-in hobs offer high cooking power and modern aesthetic appeal, their electronic pulse ignition and flame failure safety systems are far more delicate than standard stoves.
              </p>
              <p>
                If your hob stops sparking when you press the knob, or sparks incessantly without stopping, or if the flame dies out the moment you let go of the control knob, you need a technician who understands both electrical ignition circuits and gas manifold pressure.
              </p>

              <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200">
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  Direct Local Workshop on Maruti Kunj Road
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Our single registered workshop is at <strong>46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi</strong>. We visit homes throughout the Bhondsi area to inspect and repair built-in hobs without risking countertop glass breakage.
                </p>
              </div>

              <h3 className="text-xl font-bold text-slate-900 pt-4">
                Our Hob Troubleshooting Services Include:
              </h3>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Pulse Generator Replacement:</strong> Diagnosing dead ignition boxes and replacing faulty pulse spark units.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Microswitch Servicing:</strong> Fixing shorted or corroded switches beneath the rotary control knobs.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Thermocouple Calibration:</strong> Ensuring safety valves stay open while flame is active and shut down if flame is lost.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Multi-Ring Burner Restorations:</strong> Clearing dual gas injector nozzles for balanced inner and outer flame rings.</span>
                </li>
              </ul>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-xs">
                <Link
                  href="/hob-repair-service"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  ← Read Comprehensive Hob Technical Guide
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
                    src={IMAGES.services.hob.detail}
                    alt="Built-in Gas Hob Repair Service in Bhondsi"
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
                  Request Hob Service
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Call or WhatsApp our technician with your hob brand and symptoms to schedule an on-site inspection.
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
                    <span>Single workshop location: Bhondsi</span>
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
              Bhondsi Gas Hob FAQs
            </h2>
            <p className="mt-2 text-slate-600 text-sm">
              Common questions about built-in gas hob repair and electronic ignition.
            </p>
          </div>
          <FAQAccordion faqs={bhondsiHobFaqs} />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          serviceName="Gas Hob Repair in Bhondsi"
          subtitle="Speak with our local specialist in Bhondsi. We restore spark ignition, flame sensors, and burners."
        />
      </div>
    </div>
  );
}
