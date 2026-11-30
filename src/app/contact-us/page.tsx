import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import {
  Phone,
  MapPin,
  Clock,
  Compass,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BUSINESS_INFO } from "@/lib/constants";
import { generatePageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = generatePageMetadata({
  title: "Contact Us | Phone & WhatsApp Service Inquiry - Varsha Home Appliances",
  description:
    "Get in touch with Varsha Home Appliances in Bhondsi, Haryana. Call 8859950974 or message on WhatsApp for chimney, stove, hob, and mixer grinder repair.",
  path: "/contact-us",
  keywords: [
    "Contact Varsha Home Appliances",
    "Appliance repair phone number Bhondsi",
    "Chimney repair WhatsApp contact",
    "Varsha Home Appliances Bhondsi address",
  ],
});

export default function ContactUsPage() {
  return (
    <div>
      <Breadcrumbs items={[{ name: "Contact Us", url: "/contact-us" }]} />

      {/* Page Header with Rich Background Image */}
      <section className="relative bg-slate-950 text-white py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.sections.aboutHero}
            alt="Varsha Home Appliances workshop contact desk"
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
              Direct assistance channel
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Contact Varsha Home Appliances
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              We connect with customers directly by phone call and WhatsApp. No lengthy online forms or delayed email responses.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Cols: Primary Channels & Official Address */}
            <div className="lg:col-span-7 space-y-8">
              {/* Direct Communication Channels */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Phone Call Card */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-slate-900 text-white flex items-center justify-center mb-3">
                      <Phone className="w-5 h-5 fill-current" />
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      Telephone helpline
                    </span>
                    <h2 className="text-lg font-semibold text-slate-900 mt-1">
                      Direct Phone Call
                    </h2>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed font-normal">
                      Speak directly with our service technician to describe your appliance issue and request a doorstep inspection.
                    </p>
                  </div>
                  <div className="pt-2">
                    <a
                      href={BUSINESS_INFO.telLink}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs sm:text-sm transition-colors duration-150 active:scale-[0.98]"
                    >
                      <Phone className="w-4 h-4 fill-current" />
                      <span>Call {BUSINESS_INFO.phoneFormatted}</span>
                    </a>
                  </div>
                </div>

                {/* WhatsApp Chat Card */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center mb-3">
                      <WhatsAppIcon className="w-5 h-5 fill-current" />
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      Instant messaging
                    </span>
                    <h2 className="text-lg font-semibold text-slate-900 mt-1">
                      WhatsApp Chat
                    </h2>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed font-normal">
                      Send photos or short video clips of your damaged burner, noisy chimney, or broken mixer jar for faster assessment.
                    </p>
                  </div>
                  <div className="pt-2">
                    <a
                      href={BUSINESS_INFO.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs sm:text-sm transition-colors duration-150 active:scale-[0.98]"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Verified Location Box */}
              <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-slate-700" />
                  <span>Single verified workshop</span>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Official Business Address
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    All repair technicians and customer communications originate from this single registered facility:
                  </p>

                  <address className="not-italic bg-white p-4 rounded-lg border border-slate-200 mt-3 space-y-1.5 text-xs sm:text-sm leading-relaxed text-slate-800">
                    <strong className="block text-slate-900 font-semibold">
                      Only One Company: Varsha Home Appliances
                    </strong>
                    <span>46, Mayur Kunj, Near CD School,</span>
                    <span className="block">Maruti Kunj Road, Bhondsi,</span>
                    <span className="block">Haryana – 122102, India.</span>
                  </address>
                </div>

                {/* Helpful Landmarks */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-xs text-slate-600">
                  <div className="flex items-start gap-2">
                    <Compass className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 block font-semibold">Nearby Landmark:</strong>
                      Located in Mayur Kunj near CD School, right on the Maruti Kunj Road.
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 block font-semibold">Road Connectivity:</strong>
                      Easily connected to Sohna Road (NH-248A) and Maruti Kunj main market.
                    </div>
                  </div>
                </div>
              </div>

              {/* Editable Business Inquiry Hours */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Clock className="w-4 h-4 text-slate-700" />
                  <span>Inquiry & visiting hours</span>
                </div>

                <h3 className="text-base font-semibold text-slate-900">
                  Standard Operating Hours
                </h3>
                <p className="text-xs text-slate-600">
                  Our phone lines and WhatsApp channel are active for customer inquiries during the following standard hours:
                </p>

                <div className="divide-y divide-slate-100 text-xs sm:text-sm">
                  <div className="py-2.5 flex justify-between items-center">
                    <span className="text-slate-700 font-medium">Monday – Saturday</span>
                    <span className="text-slate-900 font-semibold">9:00 AM – 8:00 PM</span>
                  </div>
                  <div className="py-2.5 flex justify-between items-center">
                    <span className="text-slate-700 font-medium">Sunday</span>
                    <span className="text-slate-900 font-semibold">10:00 AM – 6:00 PM (Inquiries)</span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <em>Note:</em> Doorstep visit schedules are coordinated directly with the customer based on technician availability and urgency.
                </p>
              </div>
            </div>

            {/* Right 5 Cols: Google Maps & Directions */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Workshop Location Map
                  </h3>
                  <span className="text-xs font-mono text-slate-500">Bhondsi, Haryana</span>
                </div>

                {/* Embedded Responsive Google Map */}
                <div className="w-full h-80 rounded-lg overflow-hidden border border-slate-200 relative bg-slate-200">
                  <iframe
                    title="Varsha Home Appliances Location Map - Bhondsi, Haryana"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14050.41926601452!2d77.0602!3d28.3619!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d22c9b60b64f9%3A0x6b4ef8d6e9dc1556!2sBhondsi%2C%20Haryana%20122102!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href="https://maps.google.com/?q=Bhondsi+Haryana+122102"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs transition-colors duration-150 active:scale-[0.98]"
                  >
                    <MapPin className="w-3.5 h-3.5 text-blue-400" />
                    <span>Open in Google Maps</span>
                  </a>

                  <p className="text-xs text-slate-500 text-center leading-relaxed">
                    Visiting the workshop in person? We recommend calling ahead so we can ensure a technician is available on-site.
                  </p>
                </div>
              </div>

              {/* Service Areas Doorstep Reach Reminder */}
              <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-3">
                <span className="text-xs font-semibold text-slate-900 block">
                  Doorstep Service Areas
                </span>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Our service technician handles doorstep calls across:
                </p>
                <div className="space-y-2 text-xs font-normal text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                    <span>Bhondsi village, Mayur Kunj, and nearby societies</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                    <span>Maruti Kunj residential area and shopping lanes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                    <span>Sohna town and adjoining colonies</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                    <span>Southern Gurgaon residential sectors</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
