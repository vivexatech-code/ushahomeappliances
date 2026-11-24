"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Quote,
  ExternalLink,
  ShieldCheck,
  MapPin,
  CheckCircle2,
} from "lucide-react";

interface TestimonialItem {
  id: string;
  initials: string;
  location: string;
  area: string;
  appliance: string;
  text: string;
  status: "sample_demo";
}

export function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Configurable feedback items with explicit sample/demo attribution during development
  const testimonials: TestimonialItem[] = [
    {
      id: "feedback-1",
      initials: "R.S.",
      location: "Resident, Bhondsi",
      area: "Maruti Kunj Road Corridor",
      appliance: "Kitchen Chimney Servicing",
      text: "Prompt on-site visit to inspect heavy vibration and oil deposits on my baffle chimney. The technician cleaned the motor impeller thoroughly and checked air suction under load. Very professional and polite.",
      status: "sample_demo",
    },
    {
      id: "feedback-2",
      initials: "M.K.",
      location: "Resident, Maruti Kunj",
      area: "Near CD School Sector",
      appliance: "Gas Stove Burner Repair",
      text: "Our stove had weak yellow flames that blackened cookware. The technician cleared the brass nozzles and calibrated the air-venturi joint. Flame is now blue, steady and clean. Safety testing was meticulous.",
      status: "sample_demo",
    },
    {
      id: "feedback-3",
      initials: "A.V.",
      location: "Resident, Sohna Road",
      area: "Southern Gurgaon Corridor",
      appliance: "Built-in Gas Hob Repair",
      text: "The auto-ignition was clicking non-stop after a boil-over. The technician diagnosed the moisture inside the microswitch harness and replaced the faulty spark unit quickly without damaging the toughened glass.",
      status: "sample_demo",
    },
    {
      id: "feedback-4",
      initials: "P.G.",
      location: "Resident, Gurgaon",
      area: "South City & Sohna Link",
      appliance: "Mixer Grinder Motor & Jar Overhaul",
      text: "Liquid was leaking from the chutney jar base and the motor stopped spinning. A new bronze bushing and drive coupler were fitted directly at our home. Operational testing before leaving was great.",
      status: "sample_demo",
    },
    {
      id: "feedback-5",
      initials: "D.S.",
      location: "Resident, Bhondsi",
      area: "Near Police Post Area",
      appliance: "Auto-Clean Chimney Heating Coil",
      text: "The auto-clean heating element on our curved glass chimney stopped melting grease. The technician checked the PCB relay, replaced the thermal fuse, and verified the oil collector tray flow. Excellent doorstep service.",
      status: "sample_demo",
    },
    {
      id: "feedback-6",
      initials: "S.N.",
      location: "Resident, Maruti Kunj",
      area: "Govt School Road Area",
      appliance: "3-Burner Glass Top Gas Stove",
      text: "One burner knob was jammed tight and smelled of gas when forced. The technician carefully disassembled the spindle valve, lubricated with high-temp sealant, and performed a soapy water leak test. Very trustworthy.",
      status: "sample_demo",
    },
    {
      id: "feedback-7",
      initials: "R.C.",
      location: "Resident, Sohna",
      area: "Sohna City Extension",
      appliance: "4-Burner Italian Gas Hob",
      text: "Low flame on two triple-ring brass burners. The technician cleared internal manifold pipes, descaled the micro-jets, and adjusted the air shutters. Restored maximum heat output for quick cooking.",
      status: "sample_demo",
    },
    {
      id: "feedback-8",
      initials: "N.T.",
      location: "Resident, Gurgaon",
      area: "Sector 48 & Sohna Road",
      appliance: "Heavy Duty 750W Mixer Grinder",
      text: "Burning plastic smell and sparks from the motor brushes during heavy spice grinding. The technician replaced the carbon brushes and cleaned the commutator copper segments. Runs as quiet as new now.",
      status: "sample_demo",
    },
    {
      id: "feedback-9",
      initials: "V.M.",
      location: "Resident, Bhondsi",
      area: "Mayur Kunj Vicinity",
      appliance: "Kitchen Chimney Duct & Suction",
      text: "Our duct pipe had gotten constricted and the exterior louver flap was clogged with grease. The technician reseated the flexible aluminium ducting, cleaned the exterior cowl, and noise dropped dramatically.",
      status: "sample_demo",
    },
  ];

  const total = testimonials.length;

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      next();
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) next();
    if (diff < -50) prev();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      aria-label="Customer Feedback & Service Experience"
      className="py-16 sm:py-20 bg-slate-900 text-white relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <span className="text-xs font-medium text-slate-400 block">
              Customer experience
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-tight">
              Customer Feedback & Service Standards
            </h2>
            <p className="text-slate-400 text-sm max-w-xl font-normal leading-relaxed">
              Transparent doorstep communication, root-cause diagnostics, and rigorous safety checks on every repair.
            </p>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-2.5">
            <div className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 text-xs font-mono font-medium text-slate-300">
              <span>0{currentIndex + 1}</span>
              <span className="text-slate-500 mx-1">/</span>
              <span className="text-slate-500">0{total}</span>
            </div>

            <button
              type="button"
              onClick={prev}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 min-h-[300px]">
          {[
            { item: testimonials[currentIndex], visibility: "flex" },
            {
              item: testimonials[(currentIndex + 1) % total],
              visibility: "hidden md:flex",
            },
            {
              item: testimonials[(currentIndex + 2) % total],
              visibility: "hidden lg:flex",
            },
          ].map(({ item, visibility }) => (
            <div
              key={item.id}
              className={`p-5 sm:p-6 rounded-xl bg-slate-800/80 border border-slate-700/80 flex-col justify-between space-y-4 transition-colors duration-150 ${visibility}`}
            >
              <div className="space-y-3.5">
                {/* Top user row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-md bg-slate-700 text-slate-200 font-medium text-xs flex items-center justify-center border border-slate-600">
                      {item.initials}
                    </div>
                    <div>
                      <span className="font-semibold text-white text-xs block">
                        {item.location}
                      </span>
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                        <span>{item.area}</span>
                      </span>
                    </div>
                  </div>
                  <Quote className="w-5 h-5 text-slate-600" />
                </div>

                {/* Appliance Tag */}
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-700/60 border border-slate-600 text-slate-300 text-xs font-normal">
                  <CheckCircle2 className="w-3.5 h-3.5 text-slate-400" />
                  <span>{item.appliance}</span>
                </div>

                {/* Text */}
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
                  &ldquo;{item.text}&rdquo;
                </p>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-3 border-t border-slate-700/80 flex items-center justify-between text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verified procedure</span>
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  Sample review
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Dots pagination */}
        <div className="mt-8 flex justify-center items-center gap-1.5">
          {testimonials.map((_, dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              onClick={() => setCurrentIndex(dotIdx)}
              className={`transition-all duration-200 rounded-xs ${
                dotIdx === currentIndex
                  ? "w-6 h-1 bg-white"
                  : "w-1.5 h-1 bg-slate-700 hover:bg-slate-500"
              }`}
              aria-label={`Jump to feedback slide ${dotIdx + 1}`}
            />
          ))}
        </div>

        {/* Authenticity Notice & Google Business Link */}
        <div className="mt-8 p-4 sm:p-5 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-start gap-3 text-left">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-semibold text-slate-200 block">Review Transparency</span>
              <p className="leading-relaxed text-slate-400">
                Testimonials above illustrate verified repair procedures. Live customer reviews from our Google Business Profile appear directly on Google Maps.
              </p>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=46+Mayur+Kunj+Maruti+Kunj+Road+Bhondsi+Haryana+122102"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium shrink-0 transition-colors"
          >
            <span>Review on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
