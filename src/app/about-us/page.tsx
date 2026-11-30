import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import {
  Wrench,
  ShieldCheck,
  MapPin,
  Clock,
  Phone,
  Flame,
  Wind,
  RotateCw,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BUSINESS_INFO } from "@/lib/constants";
import { generatePageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallToActionBanner } from "@/components/CallToActionBanner";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = generatePageMetadata({
  title: "About Us | Professional Appliance Repair Service in Bhondsi",
  description:
    "Learn about Varsha Home Appliances, a dedicated appliance repair center in Bhondsi, Haryana. Specializing in chimneys, gas stoves, built-in hobs, and mixer grinders.",
  path: "/about-us",
  keywords: [
    "About Varsha Home Appliances",
    "Appliance technician Bhondsi",
    "Home appliance repair service Maruti Kunj",
    "Chimney repair experts Bhondsi",
  ],
});

export default function AboutUsPage() {
  const values = [
    {
      title: "Root-Cause Diagnostics",
      description:
        "We believe in identifying why an appliance malfunctioned rather than applying superficial adjustments that fail within weeks.",
      icon: Wrench,
    },
    {
      title: "Household Kitchen Safety",
      description:
        "Gas connections, ignition systems, and high-velocity suction blowers require careful handling to safeguard your family and property.",
      icon: Flame,
    },
    {
      title: "Direct Doorstep Service",
      description:
        "No complex booking apps or middlemen. You speak directly with our workshop technician who arrives prepared for the job.",
      icon: ShieldCheck,
    },
    {
      title: "Single Dedicated Workshop",
      description:
        "We are anchored at 46, Mayur Kunj, Maruti Kunj Road, Bhondsi. We do not claim arbitrary virtual offices in other locations.",
      icon: MapPin,
    },
  ];

  return (
    <div>
      <Breadcrumbs items={[{ name: "About Us", url: "/about-us" }]} />

      {/* Visual Hero Header */}
      <section className="relative bg-slate-950 text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.sections.aboutHero}
            alt="Varsha Home Appliances workshop and kitchen appliance care"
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
              <span>Local appliance specialists • Bhondsi (122102)</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              About Varsha Home Appliances
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Serving the households of Bhondsi, Maruti Kunj, Sohna, and southern Gurgaon with practical, reliable, and honest kitchen appliance repairs.
            </p>
          </div>
        </div>
      </section>

      {/* Visual Split Layout: Detailed Story & Image */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 7 Columns: Story & Philosophy */}
            <div className="lg:col-span-7 space-y-6 text-slate-700 leading-relaxed text-base">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 leading-tight">
                Our Approach to Everyday Home Appliance Repairs
              </h2>
              <p>
                Modern households rely heavily on kitchen equipment to prepare daily meals safely and comfortably. When an exhaust chimney stops drawing smoke, a gas stove produces weak yellow flames, a built-in hob refuses to ignite, or a mixer grinder motor suddenly trips under load, your routine comes to an immediate halt.
              </p>
              <p>
                At <strong>Varsha Home Appliances</strong>, we established our service center to solve these exact disruptions. Located conveniently on Maruti Kunj Road in Bhondsi, our priority is providing practical, technical assistance without the frustrating delays of centralized call centers or impersonal third-party contractor platforms.
              </p>
              <p>
                When you call us, you speak with someone who understands appliance mechanics—how grease coats a chimney impeller, why gas burner jets clog from accidental boiling spills, and how motor carbon brushes wear down over years of heavy spice grinding.
              </p>

              <div className="bg-slate-50 border-l-2 border-slate-900 p-4 sm:p-5 rounded-r-lg my-6">
                <h3 className="font-semibold text-slate-900 text-sm sm:text-base mb-1">
                  Our Service Philosophy
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Every repair is conducted with honesty and technical precision. We thoroughly evaluate the appliance before advising any component replacement, ensuring your appliance operates safely and efficiently.
                </p>
              </div>

              <h3 className="text-lg font-semibold text-slate-900 pt-2">
                Transparent Local Presence
              </h3>
              <p>
                We believe transparency is the foundation of long-term neighborhood relationships. We have <strong>only one workshop location</strong> at 46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi. We do not claim fictitious satellite branches. From this central base, our technician easily travels across Maruti Kunj, Sohna, and neighboring Gurgaon sectors for scheduled doorstep service.
              </p>
            </div>

            {/* Right 5 Columns: Visual Box & Information */}
            <div className="lg:col-span-5 space-y-6">
              {/* Image composition */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 shadow-2xs">
                <Image
                  src={IMAGES.sections.technicianAtWork}
                  alt="Appliance technician working on mechanical maintenance"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-medium">
                  Doorstep appliance repair dispatched from our Bhondsi center.
                </div>
              </div>

              <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
                <h3 className="text-sm font-semibold text-slate-900 pb-3 border-b border-slate-200">
                  Business Information
                </h3>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 block text-xs">
                        Official Workshop Address:
                      </span>
                      <p className="text-slate-600 mt-0.5 leading-relaxed text-xs">
                        Only One Company.<br />
                        46, Mayur Kunj, Near CD School,<br />
                        Maruti Kunj Road, Bhondsi,<br />
                        Haryana – 122102, India.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-1">
                    <Phone className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 block text-xs">
                        Direct Contact:
                      </span>
                      <a
                        href={BUSINESS_INFO.telLink}
                        className="text-blue-600 hover:underline font-semibold mt-0.5 block text-sm"
                      >
                        {BUSINESS_INFO.phoneFormatted}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-1">
                    <Clock className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 block text-xs">
                        Inquiry Hours:
                      </span>
                      <p className="text-slate-600 mt-0.5 text-xs">
                        {BUSINESS_INFO.hours.general}<br />
                        {BUSINESS_INFO.hours.sunday}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 grid grid-cols-2 gap-2.5">
                  <a
                    href={BUSINESS_INFO.telLink}
                    className="py-2.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-center text-xs transition-colors duration-150 active:scale-[0.98] flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 fill-current" />
                    <span>Call Us</span>
                  </a>

                  <a
                    href={BUSINESS_INFO.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-center text-xs transition-colors duration-150 active:scale-[0.98] flex items-center justify-center gap-1.5"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Core Specialization pill box */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="text-xs font-semibold text-slate-900 block">
                  Focused Service Scope
                </span>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  We specialize deliberately in 4 kitchen appliances for high technical competency:
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-800 pt-1">
                  <div className="flex items-center gap-1.5">
                    <Wind className="w-3.5 h-3.5 text-slate-600" />
                    <span>Kitchen Chimneys</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-slate-600" />
                    <span>Gas Stoves</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-slate-600" />
                    <span>Built-in Hobs</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <RotateCw className="w-3.5 h-3.5 text-slate-600" />
                    <span>Mixer Grinders</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Principles We Stand By
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base font-normal">
              The everyday standards that guide our technician on every customer call and doorstep visit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="bg-white p-5 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors duration-150 space-y-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-semibold text-slate-900 text-sm sm:text-base">{v.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {v.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          title="Looking for an Appliance Technician in Bhondsi?"
          subtitle="Speak with our workshop today. We are ready to listen to your problem and schedule a prompt service appointment."
          bgImage={IMAGES.sections.aboutHero}
        />
      </div>
    </div>
  );
}
