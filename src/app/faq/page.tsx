import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { HelpCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { generatePageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallToActionBanner } from "@/components/CallToActionBanner";
import { FAQAccordion } from "@/components/FAQAccordion";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = generatePageMetadata({
  title: "Frequently Asked Questions | Appliance Repair FAQs - Varsha Home Appliances",
  description:
    "Find answers to frequently asked questions about kitchen chimney, gas stove, built-in hob, and mixer grinder repair services by Varsha Home Appliances in Bhondsi.",
  path: "/faq",
  keywords: [
    "Appliance repair FAQ Bhondsi",
    "Chimney repair questions",
    "Gas stove service FAQ",
    "Hob repair questions Haryana",
    "Varsha Home Appliances questions",
  ],
});

export default function FAQPage() {
  const allFaqs = [
    {
      question: "Which home appliances does Varsha Home Appliances repair?",
      answer:
        "We specialize in four core kitchen appliances: Kitchen Chimneys (suction motor repairs, baffle filter degreasing, duct cleaning, PCB touch controls), Gas Stoves (brass burner cleaning, gas leak detection, flame tuning, valve knob servicing), Built-in Gas Hobs (electronic auto-ignition spark repair, flame-failure thermocouple checks, multi-ring burner care), and Mixer Grinders (universal motor servicing, coupler replacements, jar bronze bushing renewals, blade sharpening).",
    },
    {
      question: "Where is Varsha Home Appliances located?",
      answer:
        "Our business operates from a single, verified location: 46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi, Haryana – 122102, India. We do not maintain multiple branches or virtual offices in other towns.",
    },
    {
      question: "Do you provide doorstep repair services in Bhondsi and nearby areas?",
      answer:
        "Yes, our technicians provide on-site doorstep visits across Bhondsi, Maruti Kunj, Sohna, and southern Gurgaon residential sectors. We schedule visits directly over phone or WhatsApp.",
    },
    {
      question: "How can I request a service visit or contact your team?",
      answer:
        "You can call our direct helpline at 8859950974 or click our WhatsApp link (https://wa.me/918859950974). We do not require you to fill out lengthy website forms—you speak directly with our team.",
    },
    {
      question: "What are your business inquiry hours?",
      answer:
        "Our customer helpline and WhatsApp channel are available Monday to Saturday from 9:00 AM to 8:00 PM, and on Sundays from 10:00 AM to 6:00 PM. Doorstep visit timings are scheduled based on technician availability and customer convenience.",
    },
    {
      question: "Can I bring my mixer grinder or stove directly to your workshop in Bhondsi?",
      answer:
        "Yes, customers in Bhondsi and Maruti Kunj are welcome to drop off portable appliances like mixer grinders or gas stoves at our workshop at 46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi. We advise calling ahead so we can ensure our technician is on-site.",
    },
    {
      question: "What brands of kitchen appliances do you service?",
      answer:
        "We service all major Indian and international kitchen appliance brands including Faber, Glen, Kaff, Hindware, Elica, Sunflame, Prestige, Pigeon, Bosch, Hafele, Philips, Preethi, Sujata, Bajaj, Butterfly, and Morphy Richards.",
    },
    {
      question: "Why has my kitchen chimney stopped sucking smoke effectively?",
      answer:
        "Reduced suction is typically caused by thick grease coating the stainless steel baffle filters, an oil-encrusted centrifugal blower wheel, or an obstructed exhaust duct pipe. A deep chemical degreasing and motor turbine inspection generally restores proper air draw.",
    },
    {
      question: "Why is my gas stove flame producing yellow soot that blackens cookware?",
      answer:
        "A yellow, smoky flame indicates incomplete gas combustion. This occurs when burner ports are clogged with food residue or carbon, or when the air-mixing shutter behind the burner is improperly adjusted. We clean the burner orifices and calibrate the air-fuel mixture to produce a clean, hot blue flame.",
    },
    {
      question: "Why does my built-in hob continuously spark even after releasing the knob?",
      answer:
        "Continuous clicking usually happens when liquid from cooking spills or countertop cleaning seeps beneath the control knob collars into the microswitch contact harness, keeping the spark circuit energized. Our technician disassembles the hob, dries out the switches, and replaces any shorted contacts.",
    },
    {
      question: "Why does my mixer grinder motor trip or shut down after a few seconds?",
      answer:
        "The red push-button at the bottom of the mixer is an Overload Protector (OLP) switch designed to protect the motor from burning out when overloaded. If it trips repeatedly on light loads, it indicates motor bearing friction, worn carbon brushes, or a defective overload switch that needs replacement.",
    },
    {
      question: "Do you carry spare parts during service visits?",
      answer:
        "Yes, our technicians carry common replacement parts such as gas valves, spark generator pulse boxes, thermocouples, burner rings, mixer couplers, carbon brushes, and chimney run capacitors to complete most repairs in a single visit.",
    },
  ];

  return (
    <div>
      <Breadcrumbs items={[{ name: "FAQ", url: "/faq" }]} />

      <section className="relative bg-slate-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.sections.aboutHero}
            alt="Frequently Asked Questions - Varsha Home Appliances"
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
              Direct knowledge base
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Find clear, direct answers about our kitchen appliance repairs, service locations, doorstep appointments, and workshop details in Bhondsi.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 p-4 rounded-lg bg-slate-50/80 border border-slate-200 text-xs sm:text-sm text-slate-600 flex items-start gap-3">
            <HelpCircle className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" />
            <p>
              Have a question not listed here? Call our technician directly at{" "}
              <a href={BUSINESS_INFO.telLink} className="text-blue-600 font-medium hover:underline">
                {BUSINESS_INFO.phoneFormatted}
              </a>{" "}
              or message us on{" "}
              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 font-medium hover:underline"
              >
                WhatsApp
              </a>
              . We are happy to help.
            </p>
          </div>

          <FAQAccordion faqs={allFaqs} />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          title="Still Have Questions About Your Appliance?"
          subtitle="Speak directly with our service technician. We assess symptoms and coordinate your doorstep inspection promptly."
        />
      </div>
    </div>
  );
}
