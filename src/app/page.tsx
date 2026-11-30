import React from "react";
import Link from "next/link";
import {
  MapPin,
  Clock,
  ShieldCheck,
  Phone,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BUSINESS_INFO } from "@/lib/constants";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { ImageServiceCards } from "@/components/ImageServiceCards";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { ApplianceProblemsSection } from "@/components/ApplianceProblemsSection";
import { ServiceProcess } from "@/components/ServiceProcess";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { CallToActionBanner } from "@/components/CallToActionBanner";
import { FAQAccordion } from "@/components/FAQAccordion";

export default function HomePage() {
  const homeFaqs = [
    {
      question: "Which home appliances do you repair at Varsha Home Appliances?",
      answer:
        "We specialize in four key kitchen appliances: Kitchen Chimneys (repair, deep cleaning, motor service), Gas Stoves (burner cleaning, gas leak repair, ignition repair), Built-in Gas Hobs (spark repair, burner restoration), and Mixer Grinders (motor repair, jar coupler replacement, blade servicing).",
    },
    {
      question: "Where is your service center located?",
      answer:
        "We operate from a single, verified workshop located at 46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi, Haryana – 122102. We do not have multiple branch offices.",
    },
    {
      question: "Do you offer doorstep service in Bhondsi and nearby areas?",
      answer:
        "Yes, our technicians provide on-site repair visits across Bhondsi, Maruti Kunj, Sohna, and surrounding sectors in southern Gurgaon. You can call or WhatsApp us to coordinate a visit.",
    },
    {
      question: "How do I request an appliance repair or inspection?",
      answer:
        "Simply call our direct phone line at 8859950974 or click our WhatsApp link to message us. Let us know the appliance type, brand, and problem symptoms, and we will schedule an inspection.",
    },
    {
      question: "Do you carry spare parts for chimneys and gas stoves?",
      answer:
        "Our technicians carry common replacement components such as gas valves, spark generators, burner caps, chimney switches, and mixer coupler components during doorstep service visits.",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* 1. Hero Section: Full-Width Slideshow */}
      <HeroSlideshow />

      {/* 2. Primary Services: Image-Led Service Cards */}
      <ImageServiceCards />

      {/* 3. Why Choose Us: Visual Split Layout */}
      <WhyChooseUs />

      {/* 4. Common Appliance Problems: Visual Image Grid */}
      <ApplianceProblemsSection />

      {/* 5. Service Process: Clean 4-Step Visual Layout */}
      <ServiceProcess />

      {/* 6. Customer Reviews / Testimonials Slider */}
      <TestimonialSlider />

      {/* 7. Local Service Area & Workshop Location Section */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 text-white rounded-xl p-6 sm:p-10 lg:p-12 border border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column: Coverage Information */}
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 text-slate-300 text-xs font-normal border border-white/10">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>Verified service coverage</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-tight">
                  Doorstep Service Across Bhondsi & Adjacent Sectors
                </h2>

                <p className="text-sm text-slate-300 leading-relaxed font-normal">
                  Varsha Home Appliances operates from a single workshop at{" "}
                  <strong>46 Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi</strong>.
                  Our technician provides scheduled doorstep visits across the local corridor without third-party lead intermediaries.
                </p>

                {/* Service Area Quick Links */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                  {BUSINESS_INFO.serviceAreas.map((area) => (
                    <Link
                      key={area.name}
                      href={area.path}
                      className="p-3 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 transition-colors text-center block group"
                    >
                      <span className="text-xs font-medium text-slate-200 group-hover:text-white block transition-colors">
                        {area.name}
                      </span>
                      <span className="text-[11px] text-slate-400 mt-0.5 block">
                        Area guide →
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-5 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Single registered workshop</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span>{BUSINESS_INFO.hours.general}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Embedded Responsive Map & Direct Contact */}
              <div className="lg:col-span-5 bg-slate-800/80 rounded-xl p-5 border border-slate-700/80 space-y-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-300">
                    Workshop Map
                  </span>
                  <span className="text-slate-400">Bhondsi, Haryana</span>
                </div>

                <div className="w-full h-52 rounded-lg overflow-hidden border border-slate-700 bg-slate-900 relative">
                  <iframe
                    title="Varsha Home Appliances Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14050.41926601452!2d77.0602!3d28.3619!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d22c9b60b64f9%3A0x6b4ef8d6e9dc1556!2sBhondsi%2C%20Haryana%20122102!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                <div className="pt-1 grid grid-cols-2 gap-2.5">
                  <a
                    href={BUSINESS_INFO.telLink}
                    className="py-2.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium text-center transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 fill-current" />
                    <span>Call Technician</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium text-center transition-colors flex items-center justify-center gap-1.5"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Frequently Asked Questions Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-medium text-slate-500 block mb-2">
              Common questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
              Clear answers regarding our appliance repair services, doorstep visits, and booking process.
            </p>
          </div>

          <FAQAccordion faqs={homeFaqs} />

          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors inline-flex items-center gap-1"
            >
              <span>View all frequently asked questions</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Visual Full-Width Contact CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CallToActionBanner
          title="Schedule Your Home Appliance Repair in Bhondsi"
          subtitle="Call our workshop or send us a WhatsApp message with your appliance details. We confirm visiting slots promptly."
        />
      </div>
    </div>
  );
}
