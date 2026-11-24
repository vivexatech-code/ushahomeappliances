import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Wind,
  Wrench,
  Settings,
  Sparkles,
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
  title: "Kitchen Chimney Repair & Deep Cleaning Service in Bhondsi",
  description:
    "Professional kitchen chimney repair, deep filter cleaning, motor troubleshooting, suction restoration, and duct inspection in Bhondsi and nearby areas.",
  path: "/chimney-repair-service",
  keywords: [
    "Chimney repair Bhondsi",
    "Kitchen chimney service Bhondsi Haryana",
    "Chimney cleaning Maruti Kunj",
    "Chimney motor repair Sohna",
    "Auto clean chimney service Gurgaon",
    "Kitchen exhaust repair Bhondsi",
  ],
});

export default function ChimneyRepairPage() {
  const serviceSchema = generateServiceSchema({
    name: "Kitchen Chimney Repair & Service",
    description:
      "Expert doorstep kitchen chimney repair, motor capacitor replacement, suction restoration, baffle filter degreasing, and PCB touch panel repair in Bhondsi, Haryana.",
    path: "/chimney-repair-service",
  });

  const chimneyFaqs = [
    {
      question: "Why has my kitchen chimney lost suction power?",
      answer:
        "Suction loss typically occurs when baffle or mesh filters are clogged with hardened oil deposits, when the blower wheel impeller is weighed down by grease, or when the exhaust duct pipe is obstructed. Our technician performs a deep degreasing and examines the blower motor to restore full airflow.",
    },
    {
      question: "What causes a loud humming or vibrating noise in a chimney?",
      answer:
        "Excessive noise is usually caused by unaligned blower bearings, dried-out motor bushings, or heavy, uneven grease buildup on the fan blades throwing off its centrifugal balance. We balance the impeller and service the motor bearings to ensure quiet operation.",
    },
    {
      question: "Do you repair both baffle filter and filterless auto-clean chimneys?",
      answer:
        "Yes, we service traditional baffle filter chimneys as well as modern filterless auto-clean models. We inspect the auto-clean heating coil, oil collector channels, thermal sensors, and electronic control circuits.",
    },
    {
      question: "Can touch panel or gesture control issues be repaired?",
      answer:
        "Yes, kitchen humidity and oil vapors can affect capacitive touch panels and gesture sensor PCBs. We diagnose the control board, replace faulty micro-switches or capacitive sensors, and restore smooth touch and gesture response.",
    },
  ];

  const commonFaults = [
    {
      title: "Reduced Air Suction",
      symptom: "Smoke lingers inside the kitchen despite running the blower at full speed.",
      remedy: "Filter degreasing, blower cage washing, and exhaust duct airway clearing.",
    },
    {
      title: "Excessive Vibration & Noise",
      symptom: "Loud humming, rattling, or grinding sound during operation.",
      remedy: "Blower wheel re-balancing, motor bushing lubrication, and mounting realignment.",
    },
    {
      title: "Blower Motor Not Starting",
      symptom: "Lights turn on, but the motor hums without rotating or stays dead.",
      remedy: "Motor run-capacitor testing and replacement, winding continuity check, or switch repair.",
    },
    {
      title: "Touch Screen / Button Failure",
      symptom: "Speed control buttons stuck, gesture sensor not reacting, or random switching.",
      remedy: "Control board circuit repair, touch ribbon connector cleaning, and switch replacement.",
    },
    {
      title: "Oil Leaking From Chimney Body",
      symptom: "Black oil dripping down kitchen tiles or onto the cooking counter.",
      remedy: "Oil collection chamber clearing, seal replacement, and internal duct housing cleaning.",
    },
    {
      title: "Auto-Clean Function Not Working",
      symptom: "Auto-clean cycle does not heat up or grease does not melt into tray.",
      remedy: "Heating element continuity test, thermostat check, and relay switch inspection.",
    },
  ];

  const relatedServices = [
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
      desc: "Electronic spark pulse repair and flame-failure thermocouple checks.",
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
          { name: "Chimney Repair & Service", url: "/chimney-repair-service" },
        ]}
      />

      {/* Hero Banner with Rich Appliance Image */}
      <section className="relative bg-slate-950 text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.services.chimney.hero}
            alt="Kitchen chimney servicing and installation"
            fill
            priority
            className="object-cover object-center opacity-35"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-blue-950/70" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 text-slate-300 text-xs font-normal border border-white/10">
              <Wind className="w-3.5 h-3.5 text-slate-400" />
              <span>Suction & motor diagnostics</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Kitchen Chimney Repair & Deep Servicing
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
              Restore clean air and smoke-free cooking. Doorstep chimney maintenance, blower motor repairs, deep chemical filter degreasing, and auto-clean troubleshooting in Bhondsi, Maruti Kunj, and nearby areas.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call for Chimney Service</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>WhatsApp Chimney Inquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Split: Detailed Technical Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-slate-700 leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-tight">
                Professional Care for High-Suction Kitchen Chimneys
              </h2>
              <p>
                Electric kitchen chimneys in active Indian households face demanding cooking conditions. Vapors from mustard oil, ghee, and roasted spices carry fine grease particles that adhere to stainless steel baffle plates, the internal motor turbine, and exhaust duct pipes.
              </p>
              <p>
                Over months of continuous use, hardened grease adds physical weight to the blower wheel. This creates dynamic unbalance, leading to vibration, loud humming noises, and eventual motor overheating. Our technician uses specialized degreasers and puller tools to dismantle, clean, and balance chimney components safely.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <span>Deep Filter Degreasing</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Chemical immersion cleaning for baffle and mesh filters to dissolve grease without damaging stainless steel surfaces.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                    <Settings className="w-4 h-4 text-blue-600" />
                    <span>Impeller Fan Balancing</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Cleaning centrifugal blower blades to eliminate wobble and vibration, reducing operating motor hum.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                    <Wrench className="w-4 h-4 text-blue-600" />
                    <span>Motor & Capacitor Service</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Replacing weakened run capacitors, lubricating bronze sleeve bearings, and checking winding resistance.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                    <Wind className="w-4 h-4 text-blue-600" />
                    <span>Exhaust Duct Clearing</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Inspecting aluminum flexible pipes for sharp bends, tears, or blockages that restrict exhaust airflow.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Image Composition */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-slate-200 shadow-2xs">
                <Image
                  src={IMAGES.services.chimney.detail}
                  alt="Kitchen chimney installation and filter maintenance"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                <span className="font-semibold text-slate-900 block">
                  Supported Chimney Brands
                </span>
                <p className="text-slate-600 leading-relaxed font-normal">
                  Servicing Faber, Glen, Kaff, Hindware, Elica, and Sunflame chimneys with genuine parts.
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

      {/* Common Problems Section */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Chimney Problems We Diagnose & Fix
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Identify your chimney symptoms below to understand our repair approach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {commonFaults.map((fault) => (
              <div
                key={fault.title}
                className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-xs transition-all space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 text-sm">{fault.title}</h3>
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                    Diagnostic
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  <strong className="text-slate-800">Symptom:</strong> {fault.symptom}
                </p>
                <p className="text-xs text-emerald-700 font-medium pt-1 border-t border-slate-100">
                  <strong className="text-emerald-900">Repair:</strong> {fault.remedy}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-slate-500">
              Need service specifically in Bhondsi? Visit our local page:{" "}
              <Link
                href="/chimney-repair-in-bhondsi"
                className="text-blue-600 font-bold hover:underline"
              >
                Chimney Repair in Bhondsi, Haryana →
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Service Process */}
      <ServiceProcess />

      {/* Related Services Cards */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Other Kitchen Appliance Services
            </h2>
            <p className="mt-2 text-slate-600 text-sm">
              We also service gas stoves, built-in hobs, and mixer grinders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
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
                  <div className="p-4 space-y-1">
                    <h3 className="font-semibold text-slate-900 text-sm group-hover:text-blue-600 transition-colors">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {rel.desc}
                    </p>
                  </div>
                </Link>

                <div className="p-4 pt-2 border-t border-slate-100 space-y-2">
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
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Kitchen Chimney Service FAQs
            </h2>
            <p className="mt-2 text-slate-600 text-sm">
              Common questions regarding chimney breakdowns, cleaning, and maintenance.
            </p>
          </div>

          <FAQAccordion faqs={chimneyFaqs} />
        </div>
      </section>

      {/* Contact CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          serviceName="Kitchen Chimney Repair"
          subtitle="Speak with our chimney technician in Bhondsi. We inspect motor humming, low suction, switch faults, and duct problems."
          bgImage={IMAGES.services.chimney.hero}
        />
      </div>
    </div>
  );
}
