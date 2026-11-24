import React from "react";
import { PhoneCall, MessageSquare, CalendarCheck, Wrench } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export function ServiceProcess() {
  const steps = [
    {
      number: "01",
      title: "Contact Us",
      description: `Call our direct helpline at ${BUSINESS_INFO.phoneFormatted} or send a message on WhatsApp to initiate your service enquiry.`,
      icon: PhoneCall,
      highlight: "Direct Helpline",
    },
    {
      number: "02",
      title: "Discuss Your Appliance Problem",
      description: "Describe the observed symptoms (e.g. low suction, flame discoloration, spark failure, or motor jamming). Sharing photos helps initial diagnosis.",
      icon: MessageSquare,
      highlight: "Symptom Review",
    },
    {
      number: "03",
      title: "Service Coordination",
      description: "We coordinate a mutually agreeable visiting time slot for doorstep inspection at your residence in Bhondsi or surrounding areas.",
      icon: CalendarCheck,
      highlight: "Scheduled Visit",
    },
    {
      number: "04",
      title: "Repair & Maintenance",
      description: "Following on-site inspection and your clear approval, the repair is executed using proper tools and verified with live operational checks.",
      icon: Wrench,
      highlight: "Safety Verified",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-medium text-slate-500 block mb-2">
            Service workflow
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            How Doorstep Service Works
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
            From your phone or WhatsApp message to the on-site diagnostic inspection and completed repair.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-colors duration-150 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Top Step Number & Icon */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-sm">
                      {step.number}
                    </span>
                    <div className="w-8 h-8 rounded-md bg-slate-50 border border-slate-200 text-slate-600 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <span className="text-xs font-medium text-slate-500 block">
                    {step.highlight}
                  </span>

                  <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>Step {step.number} of 04</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
