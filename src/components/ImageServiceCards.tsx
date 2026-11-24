import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Wind, Flame, Wrench, RotateCw, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { BUSINESS_INFO } from "@/lib/constants";

export function ImageServiceCards() {
  const serviceCards = [
    {
      title: "Kitchen Chimney Repair & Servicing",
      slug: "/chimney-repair-service",
      image: IMAGES.services.chimney.card,
      alt: "Kitchen chimney exhaust servicing and deep filter cleaning",
      icon: Wind,
      badge: "Suction & Motors",
      description:
        "Comprehensive maintenance for baffle filters, suction blowers, touch screen panels, and motor capacitor replacements.",
      highlights: [
        "Centrifugal impeller balancing & degreasing",
        "Sluggish suction and noise reduction",
        "Auto-clean heating element inspection",
      ],
    },
    {
      title: "Gas Stove Repair & Burner Servicing",
      slug: "/stove-repair-service",
      image: IMAGES.services.stove.card,
      alt: "Gas stove burner flame repair and brass nozzle maintenance",
      icon: Flame,
      badge: "Blue Flame Tuning",
      description:
        "Safety-oriented gas stove servicing, brass burner unclogging, valve spindle lubrication, and gas leak prevention.",
      highlights: [
        "Yellow lazy flame to blue flame calibration",
        "Rigorous joint-pressure leakage testing",
        "Freeing seized or stiff control knobs",
      ],
    },
    {
      title: "Gas Hob Repair & Auto-Ignition",
      slug: "/hob-repair-service",
      image: IMAGES.services.hob.card,
      alt: "Built-in gas hob auto-ignition repair on countertop",
      icon: Wrench,
      badge: "Built-in Hobs",
      description:
        "Specialized diagnostics for built-in hobs, electronic pulse ignition units, microswitches, and safety thermocouples.",
      highlights: [
        "Non-sparking pulse generator replacements",
        "Continuous clicking microswitch repairs",
        "Multi-crown European brass burner care",
      ],
    },
    {
      title: "Mixer Grinder Motor & Jar Overhauls",
      slug: "/mixer-grinder-repair-service",
      image: IMAGES.services.mixer.card,
      alt: "Mixer grinder motor repair and jar coupler renewal",
      icon: RotateCw,
      badge: "Motor & Jars",
      description:
        "High-torque motor repairs, carbon brush renewal, jar coupler replacements, and sintered bronze bushing fittings.",
      highlights: [
        "Overload switch (OLP) reset & renewal",
        "Stopping jar base liquid leakage",
        "Stainless steel blade sharpening & alignment",
      ],
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-medium text-slate-500 block mb-2">
            Primary repair services
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Doorstep Diagnostics & Servicing
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
            Specialized repair for household cooking appliances with direct technician visits across Bhondsi, Maruti Kunj, and nearby areas.
          </p>
        </div>

        {/* 4 Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCards.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.slug}
                className="group bg-white rounded-xl border border-slate-200/90 overflow-hidden shadow-2xs hover:border-slate-300 hover:shadow-md transition-all duration-150 flex flex-col justify-between"
              >
                <Link
                  href={service.slug}
                  className="block focus:outline-none"
                  aria-label={`View full details for ${service.title}`}
                >
                  {/* Card Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-60" />

                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-900/80 text-white text-[11px] font-normal backdrop-blur-xs">
                        <Icon className="w-3.5 h-3.5 text-slate-300" />
                        <span>{service.badge}</span>
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 space-y-3">
                    <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                      {service.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="pt-2 space-y-1.5 border-t border-slate-100">
                      {service.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-xs text-slate-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>

                {/* Card Action Buttons: Book Now (Direct Call) & Details Link */}
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-2 border-t border-slate-100 space-y-2">
                  <a
                    href={BUSINESS_INFO.telLink}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs sm:text-sm transition-colors duration-150 active:scale-[0.98] shadow-2xs"
                  >
                    <Phone className="w-3.5 h-3.5 fill-current" />
                    <span>Book Now</span>
                  </a>
                  <div className="text-center">
                    <Link
                      href={service.slug}
                      className="text-[11px] font-medium text-slate-500 hover:text-blue-600 transition-colors inline-flex items-center gap-1"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
