import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Wrench, Phone } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { BUSINESS_INFO } from "@/lib/constants";

export function ApplianceProblemsSection() {
  const problems = IMAGES.problems;

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-medium text-slate-500 block mb-2">
            Fault diagnostics
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Common Appliance Faults Resolved
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
            Cooking heat, grease accumulation, and electrical wear degrade appliance performance. We pinpoint mechanical and electrical root causes.
          </p>
        </div>

        {/* 4 Image Problem Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {problems.map((prob) => (
            <div
              key={prob.title}
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-slate-300 hover:shadow-sm transition-colors duration-150 flex flex-col justify-between"
            >
              <div>
                {/* Problem Image with Scrim */}
                <Link
                  href={prob.link}
                  className="block relative aspect-[16/10] overflow-hidden bg-slate-100"
                  aria-label={`Learn more about ${prob.title}`}
                >
                  <Image
                    src={prob.image}
                    alt={prob.title}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-60" />

                  {/* Problem Tag */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-900/80 text-white text-[11px] font-normal backdrop-blur-xs">
                      <Wrench className="w-3 h-3 text-slate-300" />
                      <span>Diagnostics</span>
                    </span>
                  </div>
                </Link>

                {/* Problem Text */}
                <div className="p-5 space-y-2">
                  <h3 className="font-semibold text-slate-900 text-sm group-hover:text-blue-600 transition-colors leading-snug">
                    <Link href={prob.link}>{prob.title}</Link>
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {prob.desc}
                  </p>
                </div>
              </div>

              {/* Solution Link / Direct Call */}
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
                    href={prob.link}
                    className="text-[11px] font-medium text-slate-500 hover:text-blue-600 transition-colors inline-flex items-center gap-1"
                  >
                    <span>View Inspection Procedure</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
