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
  title: "Home Appliance Repair in Maruti Kunj | Chimney, Stove & Mixer Service",
  description:
    "Prompt doorstep home appliance repair in Maruti Kunj, Haryana. Dispatched from our nearby Bhondsi workshop, we fix chimneys, gas stoves, hobs, and mixer grinders.",
  path: "/home-appliance-repair-in-maruti-kunj",
  keywords: [
    "Home appliance repair in Maruti Kunj",
    "Appliance service Maruti Kunj",
    "Chimney repair Maruti Kunj Haryana",
    "Gas stove repair Maruti Kunj",
    "Mixer grinder technician Maruti Kunj",
  ],
});

export default function HomeApplianceRepairMarutiKunjPage() {
  const serviceSchema = generateServiceSchema({
    name: "Home Appliance Repair in Maruti Kunj",
    description:
      "Reliable doorstep home appliance repair for Maruti Kunj residents, dispatched directly from our nearby workshop at 46, Mayur Kunj, Maruti Kunj Road, Bhondsi.",
    path: "/home-appliance-repair-in-maruti-kunj",
  });

  const marutiKunjFaqs = [
    {
      question: "Do you have an office located inside Maruti Kunj?",
      answer:
        "We operate from a single, verified workshop situated right down the road at 46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi. We do not maintain a separate physical office inside Maruti Kunj, but because of our close proximity on the same road, our technician reaches Maruti Kunj homes very quickly.",
    },
    {
      question: "How do I request a doorstep repair visit in Maruti Kunj?",
      answer:
        "Just call us at 8859950974 or message our WhatsApp number. Let us know your street, block, or landmark in Maruti Kunj and describe the problem with your chimney, stove, hob, or mixer.",
    },
    {
      question: "What appliances do you repair for Maruti Kunj households?",
      answer:
        "We specialize in four essential kitchen appliances: Kitchen Chimneys (deep cleaning & motor repair), Gas Stoves (burner cleaning & leak fixes), Built-in Gas Hobs (auto-ignition repairs), and Mixer Grinders (coupler replacement & motor servicing).",
    },
  ];

  return (
    <div>
      <JsonLd schema={serviceSchema} />
      <Breadcrumbs
        items={[
          { name: "Services", url: "/services" },
          { name: "Appliance Repair in Maruti Kunj", url: "/home-appliance-repair-in-maruti-kunj" },
        ]}
      />

      <section className="relative bg-slate-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.sections.technicianAtWork}
            alt="Home Appliance Repair in Maruti Kunj"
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
              <span>Doorstep service for Maruti Kunj</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Home Appliance Repair in Maruti Kunj
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Fast, dependable doorstep appliance care for Maruti Kunj residents. Dispatched directly from our nearby workshop on Maruti Kunj Road in Bhondsi, we service chimneys, gas stoves, hobs, and mixer grinders.
            </p>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call for Maruti Kunj Service</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>WhatsApp Maruti Kunj Inquiry</span>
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
                Convenient Doorstep Repairs for Maruti Kunj Homes
              </h2>
              <p>
                Maruti Kunj is a vibrant residential settlement populated by busy families, teachers, defense personnel, and professionals working across Gurgaon and Sohna. In these active homes, kitchen appliances are under constant daily use. When your kitchen chimney stops drawing cooking smoke, or your gas stove starts emitting a yellow soot-producing flame, it disrupts the entire household schedule.
              </p>
              <p>
                We provide Maruti Kunj residents with quick, dependable doorstep repairs. Because our single registered center is located right down the road at <strong>46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi</strong>, our technician can reach your home promptly without transit delays.
              </p>

              <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200">
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  Clear Service Transparency
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  We want to be completely clear: we do not maintain a separate storefront inside Maruti Kunj. Our sole workshop is located in nearby Bhondsi on Maruti Kunj Road. We serve Maruti Kunj through prompt on-site doorstep visits.
                </p>
              </div>

              <h3 className="text-xl font-bold text-slate-900 pt-4">
                Services Available for Maruti Kunj Residents:
              </h3>
              <div className="space-y-3">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                  <Wind className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Kitchen Chimney Servicing</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Cleaning grease-laden baffle filters, repairing noisy blower motors, and restoring full air suction for cleaner kitchen air.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                  <Flame className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Gas Stove & Burner Maintenance</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Clearing clogged brass burner holes, adjusting yellow flame to efficient blue flame, and performing rigorous gas leak safety tests.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                  <Wrench className="w-5 h-5 text-slate-800 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Built-in Gas Hob Servicing</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Repairing spark ignition microswitches, pulse spark generators, and flame failure safety thermocouples.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                  <RotateCw className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Mixer Grinder Motor & Jar Overhauls</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Replacing worn jar couplers, replacing sintered bronze bushings to stop jar leaks, and renewing motor carbon brushes.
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
                  View Bhondsi Headquarters →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 overflow-hidden">
                <div className="relative h-44 -mx-6 -mt-6 mb-2 rounded-t-2xl overflow-hidden">
                  <Image
                    src={IMAGES.sections.whyChooseUs}
                    alt="Home Appliance Repair in Maruti Kunj"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 350px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-bold text-white bg-slate-950/80 px-2.5 py-0.5 rounded backdrop-blur-xs">
                    Rapid Maruti Kunj Coverage
                  </span>
                </div>
                <span className="text-xs font-semibold text-slate-900 block">
                  Doorstep Dispatch
                </span>
                <h3 className="text-lg font-semibold text-slate-900">
                  Service for Maruti Kunj
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Connect directly with our technician to book an on-site inspection at your home in Maruti Kunj.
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
              Maruti Kunj Appliance Service FAQs
            </h2>
            <p className="mt-2 text-slate-600 text-sm">
              Answers regarding doorstep repair visits for homes in Maruti Kunj.
            </p>
          </div>
          <FAQAccordion faqs={marutiKunjFaqs} />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          serviceName="Appliance Repair in Maruti Kunj"
          subtitle="Call our nearby Bhondsi workshop on Maruti Kunj Road. We service chimneys, gas stoves, built-in hobs, and mixer grinders."
        />
      </div>
    </div>
  );
}
