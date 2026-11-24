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
  Wind,
  Flame,
  RotateCw,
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
  title: "Home Appliance Repair in Sohna | Chimney, Stove, Hob & Mixer Service",
  description:
    "Expert doorstep appliance repair in Sohna, Haryana. Scheduled visits from our nearby Bhondsi workshop for kitchen chimneys, gas stoves, built-in hobs, and mixer grinders.",
  path: "/home-appliance-repair-in-sohna",
  keywords: [
    "Home appliance repair in Sohna",
    "Appliance service Sohna Haryana",
    "Chimney repair in Sohna",
    "Gas stove repair Sohna Road",
    "Hob technician Sohna",
  ],
});

export default function HomeApplianceRepairSohnaPage() {
  const serviceSchema = generateServiceSchema({
    name: "Home Appliance Repair in Sohna",
    description:
      "Doorstep kitchen appliance repair in Sohna, Haryana. Dispatched from our primary workshop at 46, Mayur Kunj, Maruti Kunj Road, Bhondsi.",
    path: "/home-appliance-repair-in-sohna",
  });

  const sohnaFaqs = [
    {
      question: "Do you have a physical branch office located in Sohna?",
      answer:
        "No, we do not operate a separate branch in Sohna. Our single, verified workshop is located nearby at 46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi (122102). From this center, we dispatch technicians along the Sohna Road corridor for scheduled doorstep service.",
    },
    {
      question: "Which areas in Sohna do you visit for appliance repair?",
      answer:
        "We handle service calls across Sohna town, residential colonies along the Sohna-Gurgaon Highway (NH-248A), GD Goenka University area, South of Gurgaon societies, and adjoining residential projects.",
    },
    {
      question: "How can I book a technician visit in Sohna?",
      answer:
        "Call us directly at 8859950974 or reach out via WhatsApp. Share your exact address in Sohna, the appliance model, and the issues observed. We will schedule a technician visit at a convenient time slot.",
    },
  ];

  return (
    <div>
      <JsonLd schema={serviceSchema} />
      <Breadcrumbs
        items={[
          { name: "Services", url: "/services" },
          { name: "Appliance Repair in Sohna", url: "/home-appliance-repair-in-sohna" },
        ]}
      />

      <section className="relative bg-slate-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.hero[1].url}
            alt="Home Appliance Repair in Sohna"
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
              <span>Doorstep service for Sohna</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Home Appliance Repair in Sohna
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Professional doorstep care for essential kitchen appliances. Dispatched directly down Sohna Road from our Bhondsi workshop, we repair chimneys, gas stoves, built-in hobs, and mixer grinders.
            </p>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call for Sohna Service</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>WhatsApp Sohna Inquiry</span>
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
                Reliable Kitchen Appliance Repair Across the Sohna Corridor
              </h2>
              <p>
                Sohna has developed rapidly, expanding from its historic town center into modern residential high-rises, gated townships, and independent builder floors along the Sohna-Gurgaon Highway (NH-248A). In these contemporary kitchens, chimneys, auto-ignition gas hobs, and high-wattage mixer grinders are central to daily food preparation.
              </p>
              <p>
                When an appliance breaks down, finding a technician who understands specialized auto-ignition pulse units, flame sensors, and blower motor capacitor mechanics can be challenging. Many service aggregators charge high booking fees while sending inexperienced contractors.
              </p>

              <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200">
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  Direct Dispatch from Bhondsi
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Our single physical workshop is located just north of Sohna at <strong>46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi (122102)</strong>. We do not claim a separate branch office in Sohna, but our technician easily travels down the highway for scheduled doorstep appointments.
                </p>
              </div>

              <h3 className="text-xl font-bold text-slate-900 pt-4">
                Our Appliance Services for Sohna Residents:
              </h3>
              <div className="space-y-3">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                  <Wind className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Kitchen Chimney Repairs & Degreasing</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Clearing heavy oil deposits from baffle filters, servicing blower motors to eliminate humming, and restoring strong kitchen ventilation.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                  <Flame className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Gas Stove Servicing & Leakage Testing</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Clearing choked brass burner rings, correcting yellow flame combustion, and ensuring absolute gas-tight safety at every joint.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                  <Wrench className="w-5 h-5 text-slate-800 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Built-in Gas Hob Troubleshooting</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Fixing non-sparking pulse generators, cleaning microswitches affected by cooking boil-overs, and adjusting multi-ring European burners.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                  <RotateCw className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Mixer Grinder Motor & Coupler Servicing</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Replacing worn drive couplers, renewing motor carbon brushes, and pressing new sintered bronze bushings to seal jar liquid leaks.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-xs">
                <Link
                  href="/services"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  ← View Full Service Offerings
                </Link>
                <span className="text-slate-300">|</span>
                <Link
                  href="/home-appliance-repair-in-bhondsi"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Explore Bhondsi Headquarters →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 overflow-hidden">
                <div className="relative h-44 -mx-6 -mt-6 mb-2 rounded-t-2xl overflow-hidden">
                  <Image
                    src={IMAGES.sections.technicianAtWork}
                    alt="Home Appliance Repair in Sohna"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 350px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-bold text-white bg-slate-950/80 px-2.5 py-0.5 rounded backdrop-blur-xs">
                    Sohna Corridor Dispatch
                  </span>
                </div>
                <span className="text-xs font-semibold text-slate-900 block">
                  Doorstep Service
                </span>
                <h3 className="text-lg font-semibold text-slate-900">
                  Service for Sohna
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Call or WhatsApp our technician to schedule a service visit at your residence in Sohna or along Sohna Road.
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
                    <span>Workshop: 46 Mayur Kunj, Maruti Kunj Rd, Bhondsi</span>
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
              Sohna Appliance Service FAQs
            </h2>
            <p className="mt-2 text-slate-600 text-sm">
              Answers regarding service dispatch, technician arrival, and repairs in Sohna.
            </p>
          </div>
          <FAQAccordion faqs={sohnaFaqs} />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          serviceName="Appliance Repair in Sohna"
          subtitle="Call our nearby Bhondsi workshop. We provide scheduled doorstep visits for chimneys, gas stoves, hobs, and mixer grinders in Sohna."
        />
      </div>
    </div>
  );
}
