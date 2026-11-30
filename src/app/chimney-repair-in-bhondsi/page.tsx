import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  CheckCircle2,
  Clock,
  ShieldCheck,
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
  title: "Kitchen Chimney Repair in Bhondsi | Doorstep Chimney Service",
  description:
    "Expert kitchen chimney repair in Bhondsi, Haryana. Based on Maruti Kunj Road, we provide fast doorstep blower repair, baffle filter cleaning, and suction restoration.",
  path: "/chimney-repair-in-bhondsi",
  keywords: [
    "Chimney repair in Bhondsi",
    "Kitchen chimney service Bhondsi Haryana",
    "Chimney cleaning Mayur Kunj Bhondsi",
    "Baffle filter cleaning Bhondsi",
    "Chimney technician Maruti Kunj Road",
  ],
});

export default function ChimneyRepairBhondsiPage() {
  const serviceSchema = generateServiceSchema({
    name: "Kitchen Chimney Repair in Bhondsi",
    description:
      "Locally based kitchen chimney repair in Bhondsi, Haryana. Deep filter degreasing, blower motor repair, and duct airway clearing directly from our Mayur Kunj workshop.",
    path: "/chimney-repair-in-bhondsi",
  });

  const bhondsiChimneyFaqs = [
    {
      question: "How fast can a technician visit my home in Bhondsi for chimney repair?",
      answer:
        "Because our workshop is physically located at 46, Mayur Kunj, Near CD School on Maruti Kunj Road in Bhondsi, we are already in your neighborhood. We coordinate doorstep visits quickly, often on the same day depending on technician schedules.",
    },
    {
      question: "Why do kitchen chimneys in Bhondsi accumulate heavy dust and grease?",
      answer:
        "Homes in Bhondsi and surrounding areas experience airborne dust from regional development and the nearby Aravalli terrain. When fine dust combines with mustard oil cooking vapors, it forms a thick, abrasive paste that clogs baffle filters and puts extra drag on the chimney motor.",
    },
    {
      question: "Do you clean the exhaust pipe and oil cup during service?",
      answer:
        "Yes, our complete chimney maintenance includes clearing the exhaust duct pipe, washing and degreasing oil collector cups, and ensuring the back-draft damper flap opens and shuts freely.",
    },
  ];

  return (
    <div>
      <JsonLd schema={serviceSchema} />
      <Breadcrumbs
        items={[
          { name: "Services", url: "/services" },
          { name: "Chimney Repair in Bhondsi", url: "/chimney-repair-in-bhondsi" },
        ]}
      />

      <section className="relative bg-slate-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.services.chimney.hero}
            alt="Kitchen Chimney Repair in Bhondsi"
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
              Kitchen Chimney Repair in Bhondsi
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Based right here in Bhondsi on Maruti Kunj Road, Varsha Home Appliances delivers prompt, professional doorstep chimney repair, deep chemical filter cleaning, and blower motor troubleshooting.
            </p>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call Bhondsi Technician</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>WhatsApp Bhondsi Desk</span>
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
                Local Chimney Care Right In Your Neighborhood
              </h2>
              <p>
                Living in Bhondsi means having a home close to the scenic Aravalli hills, but it also means dealing with local airborne dust that quickly combines with daily cooking grease. In independent houses, builder floors, and residential pockets along Maruti Kunj Road and Sohna Road, chimneys are essential to keep indoor air fresh.
              </p>
              <p>
                When fine grit enters a chimney blower together with heavy spice oils, the centrifugal wheel loses its dynamic balance. You begin hearing a low rumble, notice grease droplets pooling under the hood, or find smoke escaping into your living room.
              </p>

              <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200">
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  Our Direct Bhondsi Workshop Advantage
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Unlike aggregators who assign random freelance workers from across the NCR, our workshop is right at <strong>46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi</strong>. Our technician lives and works in this area, giving you direct, accountable service.
                </p>
              </div>

              <h3 className="text-xl font-bold text-slate-900 pt-4">
                What We Repair for Bhondsi Homes:
              </h3>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Sluggish or No Air Suction:</strong> Complete degreasing of baffle plates, cleaning impeller fans, and inspecting duct outlets.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Motor Humming Without Spin:</strong> Diagnosing motor run capacitors, clearing stuck bearings, and winding checks.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Vibration & Noise Reduction:</strong> Rebalancing metal blower wheels and tightening vibration-damping rubber mounts.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Touch Panel & Auto-Clean Servicing:</strong> Repairing moisture-affected PCB control circuits and heating elements.</span>
                </li>
              </ul>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-xs">
                <Link
                  href="/chimney-repair-service"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  ← Read Comprehensive Chimney Technical Guide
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
                    src={IMAGES.services.chimney.detail}
                    alt="Kitchen Chimney Service in Bhondsi"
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
                  Bhondsi Workshop
                </span>
                <h3 className="text-lg font-semibold text-slate-900">
                  Local Doorstep Dispatch
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Call our technician to arrange a doorstep visit in Bhondsi, Mayur Kunj, or Maruti Kunj Road.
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
                    <span>Single workshop location in Bhondsi</span>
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
              Bhondsi Chimney Service FAQs
            </h2>
            <p className="mt-2 text-slate-600 text-sm">
              Common questions from homeowners in Bhondsi regarding chimney repair and filter degreasing.
            </p>
          </div>
          <FAQAccordion faqs={bhondsiChimneyFaqs} />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          serviceName="Chimney Repair in Bhondsi"
          subtitle="Call our local workshop on Maruti Kunj Road. We inspect your kitchen chimney and restore full suction power."
        />
      </div>
    </div>
  );
}
