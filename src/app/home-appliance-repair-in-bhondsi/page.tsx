import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Wrench,
  MapPin,
  ShieldCheck,
  Clock,
  Phone,
  MessageCircle,
  Wind,
  Flame,
  RotateCw,
  ArrowRight,
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { generatePageMetadata, generateServiceSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallToActionBanner } from "@/components/CallToActionBanner";
import { FAQAccordion } from "@/components/FAQAccordion";
import { JsonLd } from "@/components/JsonLd";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = generatePageMetadata({
  title: "Home Appliance Repair in Bhondsi | Local Chimney, Stove, Hob & Mixer Service",
  description:
    "Trusted local home appliance repair in Bhondsi, Haryana. Based at Mayur Kunj on Maruti Kunj Road, we offer doorstep repair for chimneys, gas stoves, hobs, and mixer grinders.",
  path: "/home-appliance-repair-in-bhondsi",
  keywords: [
    "Home appliance repair in Bhondsi",
    "Home appliance service in Bhondsi",
    "Appliance technician Bhondsi Haryana",
    "Kitchen appliance repair Mayur Kunj",
    "Maruti Kunj Road appliance service",
  ],
});

export default function HomeApplianceRepairBhondsiPage() {
  const serviceSchema = generateServiceSchema({
    name: "Home Appliance Repair in Bhondsi",
    description:
      "Comprehensive doorstep home appliance repair in Bhondsi, Haryana. Specializing in kitchen chimneys, gas stoves, built-in hobs, and mixer grinders directly from our Mayur Kunj workshop.",
    path: "/home-appliance-repair-in-bhondsi",
  });

  const bhondsiFaqs = [
    {
      question: "Where is Varsha Home Appliances located in Bhondsi?",
      answer:
        "Our single registered workshop is located at 46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi, Haryana – 122102. We are situated directly on Maruti Kunj Road for easy accessibility.",
    },
    {
      question: "Which areas in and around Bhondsi do you cover for doorstep service?",
      answer:
        "Our technician covers all of Bhondsi including Mayur Kunj, the CD School vicinity, Maruti Kunj residential blocks, Sohna Road intersections, and nearby residential societies.",
    },
    {
      question: "Can I schedule a service visit for more than one appliance at the same time?",
      answer:
        "Yes, many homeowners in Bhondsi request a combined service—for instance, servicing their kitchen chimney and gas stove in the same visit. Let us know when you call or WhatsApp so our technician comes with all necessary tools.",
    },
    {
      question: "How do I book an appliance repair with Varsha Home Appliances?",
      answer:
        "Simply call our direct phone line at 8859950974 or message us on WhatsApp. Describe the appliance symptoms and we will coordinate a visiting slot.",
    },
  ];

  return (
    <div>
      <JsonLd schema={serviceSchema} />
      <Breadcrumbs
        items={[
          { name: "Services", url: "/services" },
          { name: "Home Appliance Repair in Bhondsi", url: "/home-appliance-repair-in-bhondsi" },
        ]}
      />

      {/* Visual Hero Banner */}
      <section className="relative bg-slate-950 text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.sections.technicianAtWork}
            alt="Home appliance repair technician in Bhondsi"
            fill
            priority
            className="object-cover object-center opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-blue-950/70" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-900/80 border border-white/15 text-slate-300 text-xs font-medium backdrop-blur-xs">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>Workshop & dispatch center in Bhondsi (122102)</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Home Appliance Repair in Bhondsi
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Your genuine neighborhood kitchen appliance specialists. Located right here at Mayur Kunj on Maruti Kunj Road, we deliver dependable doorstep service for chimneys, gas stoves, built-in hobs, and mixer grinders.
            </p>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call Bhondsi Workshop</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp Bhondsi Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content & Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-6 text-slate-700 leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-tight">
                Direct, Neighborly Appliance Service in Bhondsi
              </h2>
              <p>
                When a daily kitchen appliance breaks down in Bhondsi, dealing with remote customer care centers or impersonal booking platforms can lead to unfulfilled promises and endless waiting. <strong>Varsha Home Appliances</strong> was established to give local residents an honest, accessible alternative.
              </p>
              <p>
                Operating from our dedicated workshop at <strong>46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi</strong>, we are deeply familiar with the homes, water conditions, and appliance requirements in this corridor. When you reach out to us, you connect directly with the technician who handles your repair.
              </p>

              {/* 4 Image-Led Sub-Cards */}
              <h3 className="text-xl font-bold text-slate-900 pt-4">
                Our 4 Primary Repair Services in Bhondsi:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="group rounded-xl border border-slate-200 overflow-hidden bg-white shadow-2xs hover:border-slate-300 transition-colors duration-150 flex flex-col justify-between">
                  <Link href="/chimney-repair-in-bhondsi" className="block focus:outline-none">
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <Image
                        src={IMAGES.services.chimney.card}
                        alt="Kitchen chimney servicing in Bhondsi"
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 768px) 100vw, 30vw"
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <div className="flex items-center gap-2 font-semibold text-slate-900 group-hover:text-blue-600 transition-colors text-sm sm:text-base">
                        <Wind className="w-4 h-4 text-blue-600" />
                        <span>Chimney Repair</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        Deep filter degreasing, motor vibration reduction, suction recovery, and duct cleaning.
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
                        href="/chimney-repair-in-bhondsi"
                        className="text-[11px] font-medium text-slate-500 hover:text-blue-600 transition-colors inline-flex items-center gap-1"
                      >
                        <span>Bhondsi Chimney Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="group rounded-xl border border-slate-200 overflow-hidden bg-white shadow-2xs hover:border-slate-300 transition-colors duration-150 flex flex-col justify-between">
                  <Link href="/stove-repair-in-bhondsi" className="block focus:outline-none">
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <Image
                        src={IMAGES.services.stove.card}
                        alt="Gas stove burner repair in Bhondsi"
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 768px) 100vw, 30vw"
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <div className="flex items-center gap-2 font-semibold text-slate-900 group-hover:text-blue-600 transition-colors text-sm sm:text-base">
                        <Flame className="w-4 h-4 text-orange-500" />
                        <span>Gas Stove Repair</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        Brass burner de-clogging, flame color adjustment, gas leak checks, and valve knob replacements.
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
                        href="/stove-repair-in-bhondsi"
                        className="text-[11px] font-medium text-slate-500 hover:text-blue-600 transition-colors inline-flex items-center gap-1"
                      >
                        <span>Bhondsi Stove Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="group rounded-xl border border-slate-200 overflow-hidden bg-white shadow-2xs hover:border-slate-300 transition-colors duration-150 flex flex-col justify-between">
                  <Link href="/hob-repair-in-bhondsi" className="block focus:outline-none">
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <Image
                        src={IMAGES.services.hob.card}
                        alt="Built-in gas hob repair in Bhondsi"
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 768px) 100vw, 30vw"
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <div className="flex items-center gap-2 font-semibold text-slate-900 group-hover:text-blue-600 transition-colors text-sm sm:text-base">
                        <Wrench className="w-4 h-4 text-slate-800" />
                        <span>Built-in Gas Hob</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        Electronic spark pulse repair, thermocouple flame safety maintenance, and burner servicing.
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
                        href="/hob-repair-in-bhondsi"
                        className="text-[11px] font-medium text-slate-500 hover:text-blue-600 transition-colors inline-flex items-center gap-1"
                      >
                        <span>Bhondsi Hob Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="group rounded-xl border border-slate-200 overflow-hidden bg-white shadow-2xs hover:border-slate-300 transition-colors duration-150 flex flex-col justify-between">
                  <Link href="/mixer-grinder-repair-in-bhondsi" className="block focus:outline-none">
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <Image
                        src={IMAGES.services.mixer.card}
                        alt="Mixer grinder repair in Bhondsi"
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 768px) 100vw, 30vw"
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <div className="flex items-center gap-2 font-semibold text-slate-900 group-hover:text-blue-600 transition-colors text-sm sm:text-base">
                        <RotateCw className="w-4 h-4 text-emerald-600" />
                        <span>Mixer Grinder Service</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        Motor overload reset troubleshooting, drive coupler replacement, and jar bush leak sealing.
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
                        href="/mixer-grinder-repair-in-bhondsi"
                        className="text-[11px] font-medium text-slate-500 hover:text-blue-600 transition-colors inline-flex items-center gap-1"
                      >
                        <span>Bhondsi Mixer Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-blue-50/70 border border-blue-200 my-6">
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  Single Verified Facility
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  We are a local enterprise with one sole location at 46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi. We do not operate virtual franchise networks, ensuring direct accountability for every service call we attend.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-5 space-y-4">
                <span className="text-xs font-semibold text-slate-900 block">
                  Bhondsi Desk
                </span>
                <h3 className="text-lg font-semibold text-slate-900">
                  Request Doorstep Service
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Call or WhatsApp our technician directly to request service in Bhondsi, Mayur Kunj, or Maruti Kunj Road.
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
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>
                <div className="pt-3 border-t border-slate-200 text-xs text-slate-500 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Single workshop: 46 Mayur Kunj, Bhondsi</span>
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

      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Bhondsi Home Appliance FAQs
            </h2>
            <p className="mt-2 text-slate-600 text-sm">
              Answers regarding our local presence, service dispatch, and repair offerings in Bhondsi.
            </p>
          </div>
          <FAQAccordion faqs={bhondsiFaqs} />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          title="Need Appliance Repair in Bhondsi Today?"
          subtitle="Call our workshop at 46 Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi. We inspect chimneys, gas stoves, hobs, and mixer grinders."
          bgImage={IMAGES.sections.aboutHero}
        />
      </div>
    </div>
  );
}
