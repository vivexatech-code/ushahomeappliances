import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { generatePageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = generatePageMetadata({
  title: "Privacy Policy | Varsha Home Appliances",
  description:
    "Privacy Policy for Varsha Home Appliances. How we handle customer information gathered through direct telephone calls and WhatsApp inquiries.",
  path: "/privacy-policy",
  keywords: ["Privacy Policy Varsha Home Appliances", "Data protection appliance repair"],
});

export default function PrivacyPolicyPage() {
  return (
    <div>
      <Breadcrumbs items={[{ name: "Privacy Policy", url: "/privacy-policy" }]} />

      <section className="relative bg-slate-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.sections.aboutHero}
            alt="Privacy Policy - Varsha Home Appliances"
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
              Legal documentation
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Privacy Policy
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Last updated: 2026. We value your privacy and are committed to treating your personal details with transparency and respect.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              1. Overview & Business Identity
            </h2>
            <p>
              This Privacy Policy explains how <strong>Varsha Home Appliances</strong> (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) handles personal information when you visit our website or contact us for home appliance repair services.
            </p>
            <p className="mt-2">
              Our registered business address is:
            </p>
            <div className="mt-2 p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs sm:text-sm">
              <strong>Only One Company: Varsha Home Appliances</strong><br />
              46, Mayur Kunj, Near CD School,<br />
              Maruti Kunj Road, Bhondsi,<br />
              Haryana – 122102, India.<br />
              Contact Phone: 8859950974
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              2. Information We Collect
            </h2>
            <p>
              We do not use automated contact forms, account registration systems, or credit card payment gateways on this website. The information we receive is provided voluntarily by you when you initiate contact:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1.5 text-xs sm:text-sm">
              <li>
                <strong>Direct Phone Inquiries:</strong> Your telephone number and any details you share regarding your appliance fault, brand, and service location.
              </li>
              <li>
                <strong>WhatsApp Inquiries:</strong> Your phone number, WhatsApp display name, and any text messages, photographs, or videos of faulty appliances you send to help diagnose the issue.
              </li>
              <li>
                <strong>Service Address:</strong> Your physical doorstep address in Bhondsi, Maruti Kunj, Sohna, or Gurgaon when you confirm a service appointment.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              3. How We Use Your Information
            </h2>
            <p>
              Information collected is used strictly for legitimate service delivery purposes, including:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1.5 text-xs sm:text-sm">
              <li>Communicating with you about your appliance issue and coordinating technician appointment times.</li>
              <li>Dispatching our technician to your residential address for scheduled inspections and repairs.</li>
              <li>Providing post-service follow-up or addressing warranty inquiries related to replaced components.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              4. Data Protection & Sharing
            </h2>
            <p>
              We do not sell, rent, trade, or share your contact number or address with third-party marketing companies, advertisers, or lead brokers. Your information is accessed solely by our internal repair technicians to complete the requested service.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              5. Third-Party Links & Services
            </h2>
            <p>
              Our website provides links to third-party platforms such as WhatsApp (Meta Platforms) and Google Maps for convenience. When you click these links, you interact directly with those platforms under their respective privacy policies.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              6. Data Retention & Your Rights
            </h2>
            <p>
              We retain service records (such as invoices and contact logs) only as long as necessary for administrative and service warranty verification. You may contact us at any time via phone at 8859950974 to request the deletion or correction of your contact details from our records.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              7. Contact Us Regarding Privacy
            </h2>
            <p>
              If you have any questions regarding this Privacy Policy, please contact us directly:
            </p>
            <p className="mt-2 text-xs sm:text-sm font-medium text-slate-800">
              Varsha Home Appliances<br />
              46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi, Haryana – 122102<br />
              Phone: +91 8859950974 | WhatsApp: 918859950974
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
