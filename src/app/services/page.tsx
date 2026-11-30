import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Wind,
  Flame,
  Wrench,
  RotateCw,
  ArrowRight,
  Phone,
  MessageCircle,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { generatePageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceProcess } from "@/components/ServiceProcess";
import { CallToActionBanner } from "@/components/CallToActionBanner";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = generatePageMetadata({
  title: "Appliance Repair Services in Bhondsi | Chimney, Stove, Hob & Mixer",
  description:
    "Explore our complete range of kitchen appliance repair services in Bhondsi, Maruti Kunj, and Sohna. Doorstep diagnosis and maintenance for chimneys, gas stoves, built-in hobs, and mixer grinders.",
  path: "/services",
  keywords: [
    "Appliance repair services Bhondsi",
    "Kitchen appliance maintenance Haryana",
    "Chimney repair service",
    "Gas stove servicing",
    "Built in hob repair",
    "Mixer grinder repair service",
  ],
});

export default function ServicesPage() {
  const detailedServices = [
    {
      title: "Kitchen Chimney Repair & Servicing",
      icon: Wind,
      path: "/chimney-repair-service",
      image: IMAGES.services.chimney.card,
      tagline: "High-suction recovery, motor restoration, and deep grease cleaning",
      overview:
        "Kitchen chimneys in active Indian homes accumulate layers of heavy oil, spices, and carbon inside blower wheels, baffle filters, and exhaust ducts. Without regular servicing, motors overheat, suction drops drastically, and grease creates a fire hazard.",
      keyCapabilities: [
        "Suction blower motor repair, capacitor testing, and noise reduction",
        "Deep chemical degreasing for stainless steel baffle and mesh filters",
        "Touch screen panel and push-button switch PCB troubleshooting",
        "Duct pipe inspection, re-routing, and oil collector cup fitting",
        "Auto-clean heating element and thermal sensor repair",
      ],
      warningSign: "Chimney vibrating loudly, smoke escaping back into the kitchen, or touch controls unresponsive.",
    },
    {
      title: "Gas Stove Repair & Burner Servicing",
      icon: Flame,
      path: "/stove-repair-service",
      image: IMAGES.services.stove.card,
      tagline: "Brass burner unclogging, leakage testing, and flame balancing",
      overview:
        "A malfunctioning gas stove is not just an inconvenience—it is a safety risk. We repair standard 2, 3, and 4-burner stainless steel and glass-top manual gas stoves, resolving irregular flames, stubborn valves, and dangerous gas odors.",
      keyCapabilities: [
        "Thorough cleaning and de-scaling of brass burner rings and venturi tubes",
        "Gas leakage detection across rubber inlet nozzles and internal manifolds",
        "Gas valve knob replacement, lubrication, and pressure calibration",
        "Transformation of weak, yellow, soot-producing flames into efficient blue flames",
        "Stainless steel body reinforcement and rubber foot leveling",
      ],
      warningSign: "Persistent odor of LPG gas, popping sounds when lighting, or blackened cookware bottoms.",
    },
    {
      title: "Built-in Gas Hob Repair & Maintenance",
      icon: Wrench,
      path: "/hob-repair-service",
      image: IMAGES.services.hob.card,
      tagline: "Electronic auto-ignition repair, multi-ring burner care, and glass safety",
      overview:
        "Modern built-in kitchen hobs feature delicate electronic pulse generators, microswitches, and safety valves. Spilled liquids and food overflows often seep beneath knobs, causing ignition short-circuits and burner blockages.",
      keyCapabilities: [
        "Pulse spark generator testing and microswitch electrical repair",
        "Safety thermocouple inspection for flame-failure auto shutoff devices",
        "Italian and European style multi-crown brass burner cleaning",
        "Toughened glass top silicone sealing and heat-shield insulation",
        "Internal gas rail de-gunking and rotary control spindle replacement",
      ],
      warningSign: "Continuous rapid clicking without flame catching, or burner extinguishing as soon as knob is released.",
    },
    {
      title: "Mixer Grinder Repair & Jar Servicing",
      icon: RotateCw,
      path: "/mixer-grinder-repair-service",
      image: IMAGES.services.mixer.card,
      tagline: "Motor rewinding, coupler replacement, and jar leak sealing",
      overview:
        "Heavy dry grinding of spices or wet grinding of batters puts substantial strain on universal motors, drive couplers, and stainless steel jar assemblies. We service both domestic and heavy-duty mixer grinders.",
      keyCapabilities: [
        "Universal motor inspection, armature testing, and carbon brush renewal",
        "Worn-out rubber and nylon drive coupler replacement (motor and jar sides)",
        "Overload protector (OLP) switch reset and replacement",
        "Jar bronze bush fitting, shaft lubrication, and water leak prevention",
        "Stainless steel blade re-tightening, balance alignment, and sharpening",
      ],
      warningSign: "Grinder stops running suddenly with a burning smell, liquid drips onto the base, or heavy vibration.",
    },
  ];

  return (
    <div>
      <Breadcrumbs items={[{ name: "Services", url: "/services" }]} />

      {/* Visual Header Banner */}
      <section className="relative bg-slate-950 text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.sections.aboutHero}
            alt="All kitchen appliance repair services"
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
              All repair categories
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Professional Appliance Repair Services
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Specialized doorstep repairs for essential kitchen equipment across Bhondsi, Maruti Kunj, Sohna, and southern Gurgaon.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Service Cards Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {detailedServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs hover:border-slate-300 transition-colors duration-150"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  {/* Left 4 Cols: Image */}
                  <div className="lg:col-span-4 relative min-h-[260px] lg:min-h-full bg-slate-100">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent lg:hidden" />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/95 text-slate-900 text-xs font-medium border border-slate-200 shadow-2xs">
                        <Icon className="w-3.5 h-3.5 text-slate-700" />
                        <span>Category 0{index + 1}</span>
                      </span>
                    </div>
                  </div>

                  {/* Middle 5 Cols: Description & Technical Capabilities */}
                  <div className="lg:col-span-5 p-6 sm:p-8 space-y-4 flex flex-col justify-between">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">
                        {service.title}
                      </h2>
                      <p className="text-xs font-medium text-slate-600 mt-1">
                        {service.tagline}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-3 font-normal">
                        {service.overview}
                      </p>

                      <div className="pt-4 border-t border-slate-100 mt-4">
                        <span className="text-xs font-semibold text-slate-900 block mb-2">
                          Technical Capabilities:
                        </span>
                        <div className="space-y-1.5">
                          {service.keyCapabilities.slice(0, 3).map((cap, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                              <CheckCircle2 className="w-3.5 h-3.5 text-slate-600 shrink-0 mt-0.5" />
                              <span>{cap}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 flex flex-wrap items-center gap-3">
                      <a
                        href={BUSINESS_INFO.telLink}
                        className="inline-flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs transition-colors duration-150 active:scale-[0.98] shadow-2xs"
                      >
                        <Phone className="w-3.5 h-3.5 fill-current" />
                        <span>Book Now (Call)</span>
                      </a>
                      <Link
                        href={service.path}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-600 transition-colors"
                      >
                        <span>Technical Guide</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Right 3 Cols: Warning Signs & Quick CTAs */}
                  <div className="lg:col-span-3 bg-slate-50/70 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-slate-200/80 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center gap-1.5 text-slate-800 text-xs font-medium mb-2">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>Common Warning Sign:</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed bg-white p-3.5 rounded-lg border border-slate-200">
                        {service.warningSign}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2">
                      <a
                        href={BUSINESS_INFO.telLink}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs transition-colors duration-150 active:scale-[0.98]"
                      >
                        <Phone className="w-3.5 h-3.5 fill-current" />
                        <span>Book Now (Direct Call)</span>
                      </a>

                      <a
                        href={BUSINESS_INFO.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition-colors duration-150 active:scale-[0.98]"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-current" />
                        <span>WhatsApp Inquiry</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Service Process */}
      <ServiceProcess />

      {/* Contact CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          title="Need An Appliance Repaired at Your Doorstep?"
          subtitle="Call Varsha Home Appliances now or message our WhatsApp helpline. We assess your issue and schedule an on-site visit."
          bgImage={IMAGES.sections.ctaBanner}
        />
      </div>
    </div>
  );
}
