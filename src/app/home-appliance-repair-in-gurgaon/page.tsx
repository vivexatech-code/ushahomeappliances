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
  title: "Home Appliance Repair in Gurgaon | Doorstep Chimney, Hob & Stove Service",
  description:
    "Reliable doorstep kitchen appliance repair for southern Gurgaon sectors. Dispatched from our nearby Bhondsi workshop, we repair chimneys, gas stoves, built-in hobs, and mixer grinders.",
  path: "/home-appliance-repair-in-gurgaon",
  keywords: [
    "Home appliance repair in Gurgaon",
    "Kitchen appliance repair Gurgaon",
    "Chimney repair Gurgaon Sohna Road",
    "Gas hob repair Gurgaon",
    "Gas stove technician Gurgaon Haryana",
  ],
});

export default function HomeApplianceRepairGurgaonPage() {
  const serviceSchema = generateServiceSchema({
    name: "Home Appliance Repair in Gurgaon",
    description:
      "Doorstep kitchen appliance repair for southern Gurgaon residences, dispatched directly from our workshop at 46, Mayur Kunj, Maruti Kunj Road, Bhondsi.",
    path: "/home-appliance-repair-in-gurgaon",
  });

  const gurgaonFaqs = [
    {
      question: "Which parts of Gurgaon do you cover for doorstep service?",
      answer:
        "We primarily serve southern Gurgaon residential sectors connected via the Sohna Road (NH-248A) corridor, including Badshahpur, Subhash Chowk, Sector 47, 48, 49, 66, 67, 68, 69, 70, and Golf Course Extension Road periphery.",
    },
    {
      question: "Do you have multiple branch offices in Gurgaon?",
      answer:
        "No. We have only one company workshop, located at 46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi, Haryana – 122102. We dispatch experienced technicians directly from this facility to attend scheduled doorstep repair calls in Gurgaon.",
    },
    {
      question: "Can you repair modern touch-screen and gesture-controlled chimneys in Gurgaon apartments?",
      answer:
        "Yes, our technician is experienced with advanced chimney electronics including gesture-control optical sensors, capacitive touch glass panels, auto-clean heating circuits, and high-efficiency BLDC/copper motors from brands like Faber, Glen, Kaff, Hindware, and Elica.",
    },
    {
      question: "How do I schedule an appliance repair in Gurgaon?",
      answer:
        "Call our direct helpline at 9068548152 or reach us on WhatsApp. Provide your sector/apartment details and describe the problem with your chimney, stove, hob, or mixer to coordinate a visiting slot.",
    },
  ];

  return (
    <div>
      <JsonLd schema={serviceSchema} />
      <Breadcrumbs
        items={[
          { name: "Services", url: "/services" },
          { name: "Appliance Repair in Gurgaon", url: "/home-appliance-repair-in-gurgaon" },
        ]}
      />

      <section className="relative bg-slate-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.hero[3].url}
            alt="Home Appliance Repair in Gurgaon"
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
              <span>Doorstep service for Southern Gurgaon</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Home Appliance Repair in Gurgaon
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Dependable doorstep repair for modern kitchen appliances. Dispatched from our nearby Bhondsi workshop, we service kitchen chimneys, built-in gas hobs, gas stoves, and mixer grinders across southern Gurgaon sectors.
            </p>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call for Gurgaon Service</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>WhatsApp Gurgaon Inquiry</span>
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
                Focused Appliance Care for Gurgaon Kitchens
              </h2>
              <p>
                In Gurgaon’s modern apartments, high-rise condominiums, and independent builder floors, kitchens are equipped with sophisticated modular appliances. High-capacity suction chimneys, glass built-in hobs, and multi-jar food preparation mixers work continuously to support busy family lifestyles.
              </p>
              <p>
                When a built-in hob sparks uncontrollably due to a boil-over or a kitchen chimney fails to exhaust heavy cooking fumes, waiting for corporate call centers with multi-tiered escalation chains can be deeply frustrating. Varsha Home Appliances offers a direct, technician-led solution.
              </p>

              <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200">
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  Transparent Workshop Disclosure
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  We believe in complete honesty with our customers: our sole physical workshop is located at <strong>46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi (122102)</strong>. We do not operate multiple virtual branches across Gurgaon. From our Bhondsi center, we provide scheduled doorstep service calls throughout the southern Gurgaon corridor.
                </p>
              </div>

              <h3 className="text-xl font-bold text-slate-900 pt-4">
                Our Primary Gurgaon Appliance Services:
              </h3>
              <div className="space-y-3">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                  <Wind className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Modular Kitchen Chimney Servicing</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Chemical filter degreasing, blower motor balancing, duct clearance, and gesture/touch sensor circuit repair for premium chimney brands.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                  <Wrench className="w-5 h-5 text-slate-800 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Built-in Gas Hob Troubleshooting</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Auto-ignition pulse unit replacement, flame-failure thermocouple testing, and European Sabaf brass burner de-scaling.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                  <Flame className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Gas Stove Servicing & PNG/LPG Checks</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Clearing burner nozzles, tuning air shutters to remove yellow soot, and conducting safety pressure tests on all gas connections.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                  <RotateCw className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Mixer Grinder Motor & Coupler Care</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Overhauling universal motors, replacing worn nylon couplers, and installing fresh bronze bushings to eliminate jar liquid seepage.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-xs">
                <Link
                  href="/services"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  ← Explore Complete Service Directory
                </Link>
                <span className="text-slate-300">|</span>
                <Link
                  href="/home-appliance-repair-in-bhondsi"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  View Bhondsi Workshop →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 overflow-hidden">
                <div className="relative h-44 -mx-6 -mt-6 mb-2 rounded-t-2xl overflow-hidden">
                  <Image
                    src={IMAGES.sections.kitchenSafety}
                    alt="Home Appliance Repair in Gurgaon"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 350px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-bold text-white bg-slate-950/80 px-2.5 py-0.5 rounded backdrop-blur-xs">
                    Gurgaon Doorstep Routing
                  </span>
                </div>
                <span className="text-xs font-semibold text-slate-900 block">
                  Doorstep Dispatch
                </span>
                <h3 className="text-lg font-semibold text-slate-900">
                  Service for Gurgaon
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Call or WhatsApp our technician to schedule a doorstep visit in southern Gurgaon sectors or along Sohna Road.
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
              Gurgaon Appliance Service FAQs
            </h2>
            <p className="mt-2 text-slate-600 text-sm">
              Answers regarding doorstep repair scheduling and service coverage for southern Gurgaon.
            </p>
          </div>
          <FAQAccordion faqs={gurgaonFaqs} />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          serviceName="Appliance Repair in Gurgaon"
          subtitle="Call our workshop on Maruti Kunj Road, Bhondsi. We schedule doorstep service across southern Gurgaon for chimneys, gas stoves, hobs, and mixer grinders."
        />
      </div>
    </div>
  );
}
