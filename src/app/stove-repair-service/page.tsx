import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Flame,
  Wrench,
  ShieldCheck,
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
  title: "Gas Stove Repair & Burner Servicing in Bhondsi | Varsha Home Appliances",
  description:
    "Reliable gas stove repair, brass burner cleaning, gas leak detection, low flame troubleshooting, and valve knob servicing in Bhondsi, Maruti Kunj, and Sohna.",
  path: "/stove-repair-service",
  keywords: [
    "Gas stove repair Bhondsi",
    "Gas stove servicing Maruti Kunj",
    "Gas burner cleaning Bhondsi",
    "Gas leak repair Sohna",
    "Gas chulha repair Gurgaon",
    "LPG stove technician Bhondsi",
  ],
});

export default function StoveRepairPage() {
  const serviceSchema = generateServiceSchema({
    name: "Gas Stove Repair & Service",
    description:
      "Expert doorstep gas stove repair, brass burner de-clogging, valve knob replacement, flame color adjustment, and gas leak sealing in Bhondsi, Haryana.",
    path: "/stove-repair-service",
  });

  const stoveFaqs = [
    {
      question: "Why is my gas stove flame yellow and depositing black soot on utensils?",
      answer:
        "A yellow flame indicates incomplete combustion, which happens when burner ports are clogged with carbon or when the air-to-gas ratio in the mixing tube is incorrect. Our technician cleans the burner orifices and adjusts the venturi air shutter to produce a clean, hot blue flame.",
    },
    {
      question: "What should I do if I smell gas around my stove?",
      answer:
        "If you smell gas, immediately turn off the cylinder regulator, avoid operating any electrical switches or matches, and ensure cross-ventilation by opening windows. Contact us right away for an emergency leakage inspection across hose pipes, nozzles, and valve spindles.",
    },
    {
      question: "Why has the gas flame become very weak even on high setting?",
      answer:
        "Low flame is typically caused by food spills (like boiled milk or dal) drying inside the micro-orifices of the brass burner cap or nozzle jet. We clear these jets with precision pin tools and check internal gas line pressure.",
    },
    {
      question: "Can stiff or jammed gas stove knobs be repaired?",
      answer:
        "Yes, heat and food grease can seize the brass valve core. We disassemble the valve, clean the accumulated debris, apply specialized heat-resistant gas cock grease, or replace worn spindle pins to ensure smooth, effortless rotation.",
    },
  ];

  const stoveProblems = [
    {
      title: "Yellow or Orange Lazy Flame",
      cause: "Carbon buildup in burner rings or insufficient oxygen mixing in the venturi tube.",
      action: "Precision jet de-clogging and air-fuel ratio calibration for soot-free blue combustion.",
    },
    {
      title: "Gas Smell or Audible Hissing",
      cause: "Hardened rubber hose, loose nozzle clamps, or worn internal valve gaskets.",
      action: "Comprehensive soap-solution leak testing and replacement of cracked washers and safety hoses.",
    },
    {
      title: "Very Low or Uneven Flame",
      cause: "Clogged brass burner cap ports caused by repeated boiling liquid spills.",
      action: "Ultrasonic / chemical de-scaling of brass burner rings and nozzle jet re-boring.",
    },
    {
      title: "Stiff / Jammed Gas Knobs",
      cause: "Degraded lubrication and grease buildup inside the brass rotary valve spindle.",
      action: "Disassembly, valve core cleaning, lubrication with high-temp sealant, or valve replacement.",
    },
    {
      title: "Popping Noise When Turning Off",
      cause: "Flashback or delayed ignition caused by air-gap misalignment in burner bases.",
      action: "Burner seat alignment and inspection of burner base seals to ensure stable flame cutoff.",
    },
    {
      title: "Glass Top Damage / Loose Fittings",
      cause: "Thermal stress or improper pan support seating causing wobbling.",
      action: "Pan support leveling, rubber buffer replacement, and structural frame tightening.",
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
      title: "Built-in Gas Hob Repair",
      path: "/hob-repair-service",
      image: IMAGES.services.hob.card,
      desc: "Auto-ignition pulse unit replacement and flame sensor tuning.",
    },
    {
      title: "Mixer Grinder Repair",
      path: "/mixer-grinder-repair-service",
      image: IMAGES.services.mixer.card,
      desc: "Motor rewinding, coupler replacement, and jar leak sealing.",
    },
  ];

  return (
    <div>
      <JsonLd schema={serviceSchema} />
      <Breadcrumbs
        items={[
          { name: "Services", url: "/services" },
          { name: "Gas Stove Repair & Service", url: "/stove-repair-service" },
        ]}
      />

      {/* Hero Banner with Rich Appliance Image */}
      <section className="relative bg-slate-950 text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.services.stove.hero}
            alt="Gas stove burner flame servicing"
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
              <Flame className="w-3.5 h-3.5 text-orange-400" />
              <span>Burner & flame calibration</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Gas Stove Repair & Burner Servicing
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
              Safe, reliable doorstep gas stove maintenance. We service 2-burner, 3-burner, and 4-burner stainless steel and glass-top stoves in Bhondsi, Maruti Kunj, and nearby areas.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call Stove Technician</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>WhatsApp Stove Inquiry</span>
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
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-tight">
                Safety-First Gas Stove Inspection & Repair
              </h2>
              <p>
                A gas stove is the workhorse of the home kitchen. Because it handles combustible liquefied petroleum gas (LPG) or piped natural gas (PNG), even small irregularities—such as a faint gas odor, a hissing sound, or delayed ignition—warrant prompt technical attention.
              </p>
              <p>
                Common problems like low flame, yellow soot, and jammed knobs occur naturally over time as cooking grease, dust, and food boil-overs enter the burner cups and valve spindles. Our technician inspects every component from the rubber hose inlet to the brass burner caps.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <span>Brass Burner Restorations</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Cleaning, de-scaling, and unclogging individual flame ports to ensure uniform 360-degree flame propagation.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Leakage Prevention</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Checking internal copper gas pipes, rubber hose joints, valve seals, and pressure test points for complete safety.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                    <Settings className="w-4 h-4 text-blue-600" />
                    <span>Valve Knob Servicing</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Freeing jammed knobs, replacing fractured spindle stems, and lubricating valve barrels with gas-rated lubricants.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                    <Wrench className="w-4 h-4 text-slate-700" />
                    <span>Air-Venturi Calibration</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Balancing the oxygen intake collar behind the burner to eliminate yellow soot and optimize fuel efficiency.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Image Composition */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-slate-200 shadow-2xs">
                <Image
                  src={IMAGES.services.stove.detail}
                  alt="Gas stove burner restoration and flame calibration"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                <span className="font-semibold text-slate-900 block">
                  Supported Gas Stove Brands
                </span>
                <p className="text-slate-600 leading-relaxed font-normal">
                  Sunflame, Prestige, Glen, Pigeon, Butterfly, and all 2, 3, and 4-burner cooktops.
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

      {/* Common Stove Problems */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Common Gas Stove Faults & Diagnostic Solutions
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Learn how we address irregular flame patterns, gas odors, and stiff knobs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {stoveProblems.map((prob) => (
              <div
                key={prob.title}
                className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-xs transition-all space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 text-sm">{prob.title}</h3>
                  <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">
                    Stove Fault
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  <strong className="text-slate-800">Root Cause:</strong> {prob.cause}
                </p>
                <p className="text-xs text-blue-700 font-medium pt-1 border-t border-slate-100">
                  <strong className="text-blue-900">Our Fix:</strong> {prob.action}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-slate-500">
              Need local service in Bhondsi? Visit our location page:{" "}
              <Link
                href="/stove-repair-in-bhondsi"
                className="text-blue-600 font-bold hover:underline"
              >
                Gas Stove Repair in Bhondsi, Haryana →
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
              We also service kitchen chimneys, built-in gas hobs, and mixer grinders.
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
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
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
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Gas Stove Repair FAQs
            </h2>
            <p className="mt-2 text-slate-600 text-sm">
              Answers regarding common gas stove breakdowns, flame issues, and doorstep service.
            </p>
          </div>

          <FAQAccordion faqs={stoveFaqs} />
        </div>
      </section>

      {/* CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          serviceName="Gas Stove Repair"
          subtitle="Get in touch with our Bhondsi workshop. We inspect low flames, burner clogs, stiff knobs, and gas leaks promptly."
          bgImage={IMAGES.services.stove.hero}
        />
      </div>
    </div>
  );
}
