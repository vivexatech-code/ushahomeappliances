import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Zap,
  ShieldCheck,
  Flame,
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
  title: "Gas Hob Repair & Auto-Ignition Servicing in Bhondsi | Varsha Home Appliances",
  description:
    "Expert built-in gas hob repair, spark ignition troubleshooting, multi-ring brass burner servicing, and glass hob maintenance in Bhondsi, Maruti Kunj, and Sohna.",
  path: "/hob-repair-service",
  keywords: [
    "Gas hob repair Bhondsi",
    "Built in hob servicing Maruti Kunj",
    "Hob auto ignition repair Sohna",
    "Kitchen hob technician Gurgaon",
    "Glass top hob spark repair Bhondsi",
    "Multi burner hob service Haryana",
  ],
});

export default function HobRepairPage() {
  const serviceSchema = generateServiceSchema({
    name: "Gas Hob Repair & Service",
    description:
      "Professional doorstep repair for built-in gas hobs, electronic auto-ignition pulse units, microswitch replacement, and multi-crown burner restoration in Bhondsi, Haryana.",
    path: "/hob-repair-service",
  });

  const hobFaqs = [
    {
      question: "Why does my gas hob spark continuously even when I release the knob?",
      answer:
        "Continuous sparking is almost always caused by liquid seeping beneath the control knob into the microswitch contact harness during cooking spills or cleaning. The moisture keeps the electrical circuit closed. Our technician disassembles the hob, dries and tests each microswitch, and replaces damaged switch contacts.",
    },
    {
      question: "Why does the hob burner turn off as soon as I release the control knob?",
      answer:
        "Modern hobs with flame failure safety features use a thermocouple sensing device. When the burner lights, the thermocouple must heat up to keep the internal electromagnetic safety valve open. If the thermocouple tip is oxidized, misaligned, or defective, the valve snaps shut, cutting the flame. We clean or replace the thermocouple assembly.",
    },
    {
      question: "Can battery-operated pulse generators be repaired or replaced?",
      answer:
        "Yes, if there is no clicking sound or spark across all burners even with a fresh battery, the high-voltage pulse generator box may have failed. We carry standard 4-point and 5-point pulse generator units to replace faulty units on-site.",
    },
    {
      question: "Do you repair both glass-top and stainless steel built-in hobs?",
      answer:
        "Yes, we service built-in hobs from all popular brands including Bosch, Faber, Glen, Kaff, Hindware, Hafele, and Sunflame, handling both toughened glass and stainless steel chassis models.",
    },
  ];

  const hobProblems = [
    {
      title: "Auto-Ignition Pulse Failure",
      symptom: "No spark jumping from the ceramic spark plug when pressing the knob.",
      fix: "Pulse generator testing, wiring harness continuity check, and electrode cleaning.",
    },
    {
      title: "Flame Cuts Out Upon Knob Release",
      symptom: "Flame ignites while holding down knob, but extinguishes immediately when released.",
      fix: "Thermocouple tip decarbonization, alignment with flame ring, or magnet valve replacement.",
    },
    {
      title: "Continuous Rapid Spark Clicking",
      symptom: "Ignition sparks fire non-stop on all burners without anyone touching the knobs.",
      fix: "De-moisturizing switch assembly, microswitch insulation testing, and harness replacement.",
    },
    {
      title: "Uneven Multi-Crown Flame Spread",
      symptom: "Inner burner ring burns with large yellow flame while outer ring is dead or sputtering.",
      fix: "Disassembling multi-ring European brass burner bases, clearing dual-injector nozzles.",
    },
    {
      title: "Stiff Rotary Gas Controls",
      symptom: "Knobs are difficult to push down or turn, risking plastic knob fracture.",
      fix: "Internal spindle lubrication with specialized gas cock lubricant and shaft clearing.",
    },
    {
      title: "Loose Glass Fitting & Sealing",
      symptom: "Countertop spills seeping underneath the hob rim into lower kitchen cabinets.",
      fix: "Replacing degraded perimeter heat-resistant foam seals and leveling mounting brackets.",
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
      title: "Mixer Grinder Repair",
      path: "/mixer-grinder-repair-service",
      image: IMAGES.services.mixer.card,
      desc: "Motor overhauls, coupler renewals, and jar bush leak repairs.",
    },
  ];

  return (
    <div>
      <JsonLd schema={serviceSchema} />
      <Breadcrumbs
        items={[
          { name: "Services", url: "/services" },
          { name: "Gas Hob Repair & Service", url: "/hob-repair-service" },
        ]}
      />

      {/* Hero Banner with Rich Appliance Image */}
      <section className="relative bg-slate-950 text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.services.hob.hero}
            alt="Built-in gas hob repair and auto-ignition maintenance"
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
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Built-in kitchen hob specialists</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Gas Hob Repair & Servicing
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Specialized diagnostics for built-in kitchen hobs. Electronic spark ignition repair, thermocouple safety restoration, and multi-crown burner servicing in Bhondsi, Maruti Kunj, and nearby areas.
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

      {/* Visual Split Layout */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6 text-slate-700 leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 leading-tight">
                Precision Care for Modern Built-in Hobs
              </h2>
              <p>
                Unlike standard free-standing gas stoves, modern built-in hobs integrate seamlessly into kitchen granite countertops. Beneath their sleek toughened glass or brushed steel surfaces lie intricate electrical microswitches, pulse spark modules, and safety thermocouples.
              </p>
              <p>
                Because hobs are recessed flush into the counter, food boil-overs easily drain into the internal chassis. Moisture seeps into ignition microswitches, grease blocks dual-channel brass injectors, and oil vapors degrade internal wiring harnesses. Our technician services the hob without risking countertop damage.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-semibold text-slate-900 text-sm">
                    <Zap className="w-4 h-4 text-amber-500" />
                    <span>Auto-Ignition Pulse Repair</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Diagnosing battery and AC pulse spark boxes, ceramic spark plugs, and repairing shorted microswitches.
                  </p>
                </div>

                <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-semibold text-slate-900 text-sm">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Thermocouple Safety Testing</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Testing flame-failure devices (FFD) to ensure gas supply automatically shuts down if the flame goes out.
                  </p>
                </div>

                <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-semibold text-slate-900 text-sm">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <span>Multi-Crown Brass Burners</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Servicing European and Sabaf-style multi-ring burner caps, de-scaling dual injector jets.
                  </p>
                </div>

                <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-semibold text-slate-900 text-sm">
                    <Settings className="w-4 h-4 text-blue-600" />
                    <span>Glass Countertop Resealing</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Replacing damaged sealing gaskets along the hob rim to protect kitchen cabinetry beneath.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Image Composition */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-slate-200 shadow-2xs">
                <Image
                  src={IMAGES.services.hob.detail}
                  alt="Built-in gas hob ignition repair and glass care"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                <span className="font-semibold text-slate-900 block">
                  Built-in Hob Brands Serviced
                </span>
                <p className="text-slate-600 leading-relaxed font-normal">
                  Servicing Bosch, Faber, Glen, Kaff, Hindware, Hafele, and Sunflame hobs across Bhondsi and nearby areas.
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

      {/* Common Hob Problems */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Common Built-in Hob Faults & Solutions
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base font-normal">
              Learn how we resolve continuous sparking, non-starting burners, and flame cutoffs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {hobProblems.map((prob) => (
              <div
                key={prob.title}
                className="p-5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors duration-150 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-900 text-sm">{prob.title}</h3>
                  <span className="text-[11px] font-mono font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-sm">
                    Hob fault
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  <strong className="text-slate-800">Symptom:</strong> {prob.symptom}
                </p>
                <p className="text-xs text-emerald-700 font-medium pt-1 border-t border-slate-100">
                  <strong className="text-emerald-900">Our Resolution:</strong> {prob.fix}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-slate-500">
              Need local service in Bhondsi? Visit our location page:{" "}
              <Link
                href="/hob-repair-in-bhondsi"
                className="text-blue-600 font-medium hover:underline"
              >
                Built-in Hob Repair in Bhondsi, Haryana →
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
              We also service kitchen chimneys, gas stoves, and mixer grinders.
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
              Built-in Gas Hob FAQs
            </h2>
            <p className="mt-2 text-slate-600 text-sm font-normal">
              Answers regarding electronic ignition, flame failure safety, and burner repairs.
            </p>
          </div>

          <FAQAccordion faqs={hobFaqs} />
        </div>
      </section>

      {/* CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          serviceName="Built-in Gas Hob Repair"
          subtitle="Call our workshop in Bhondsi. We resolve sparking faults, burner cuts, and loose fittings for modern kitchen hobs."
          bgImage={IMAGES.services.hob.hero}
        />
      </div>
    </div>
  );
}
