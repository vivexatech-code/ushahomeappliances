import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { generatePageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = generatePageMetadata({
  title: "Terms and Conditions | Varsha Home Appliances",
  description:
    "Terms and Conditions governing appliance repair and maintenance services provided by Varsha Home Appliances in Bhondsi, Haryana.",
  path: "/terms-and-conditions",
  keywords: ["Terms and conditions Varsha Home Appliances", "Appliance service terms Haryana"],
});

export default function TermsAndConditionsPage() {
  return (
    <div>
      <Breadcrumbs items={[{ name: "Terms & Conditions", url: "/terms-and-conditions" }]} />

      <section className="relative bg-slate-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.sections.kitchenSafety}
            alt="Terms and Conditions - Varsha Home Appliances"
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
              Service agreement
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Terms & Conditions
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Last updated: 2026. Please read these terms carefully before scheduling an appliance repair service with us.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              1. Scope of Services
            </h2>
            <p>
              <strong>Varsha Home Appliances</strong> operates as an independent home appliance repair and maintenance service provider based at 46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi, Haryana – 122102. Our specialized services are limited to:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-xs sm:text-sm">
              <li>Kitchen Chimney Repair, Deep Cleaning & Servicing</li>
              <li>Gas Stove Repair, Burner Cleaning & Leakage Rectification</li>
              <li>Built-in Gas Hob Servicing & Auto-Ignition Pulse Repair</li>
              <li>Mixer Grinder Motor Servicing, Coupler Renewal & Jar Maintenance</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              2. Service Requests & Doorstep Appointments
            </h2>
            <p>
              Service appointments are requested via telephone call (+91 9068548152) or WhatsApp. Appointment times are mutually coordinated based on technician routes and customer availability. While we make every practical effort to honor agreed time windows, unforeseen traffic or extended repairs on prior jobs may occasionally impact schedules.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              3. Diagnostic Inspection & Customer Approval
            </h2>
            <p>
              Our technician inspects the faulty appliance on-site to identify the mechanical, gas, or electrical root cause. The technician explains the necessary corrective work and any replacement components required. No repair work or component replacement is initiated without the explicit verbal consent of the customer.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              4. Replacement Components & Warranty Terms
            </h2>
            <p>
              Replacement parts (such as gas valves, thermocouples, pulse ignition units, carbon brushes, and couplers) are selected for durability and compatibility with your appliance brand. Any applicable warranty on newly installed replacement parts applies strictly to the specific part replaced and does not extend to unrelated pre-existing appliance wear or subsequent physical accidents.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              5. Customer Responsibilities & Site Access
            </h2>
            <p>
              The customer is responsible for:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-xs sm:text-sm">
              <li>Providing safe, well-lit physical access to the appliance requiring service.</li>
              <li>Ensuring electricity and gas supplies are available for live operational testing after completion.</li>
              <li>An adult representative must remain present during the entire doorstep inspection and repair.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              6. Payment Terms
            </h2>
            <p>
              Payment for services rendered and replacement components installed is due upon completion of the repair work, following live demonstration and operational verification of the appliance. Payment may be settled via standard digital payment modes or cash directly with the attending technician.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              7. Limitation of Liability
            </h2>
            <p>
              We exercise professional care during all service procedures. However, we are not liable for pre-existing structural decay, corrosion of old plumbing/cabinets, glass fractures resulting from prior thermal stress, or damage caused by subsequent tampering by unauthorized third parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              8. Contact & Legal Inquiries
            </h2>
            <p>
              For any questions regarding these terms, contact our workshop:
            </p>
            <p className="mt-2 text-xs sm:text-sm font-medium text-slate-800">
              Only One Company: Varsha Home Appliances<br />
              46, Mayur Kunj, Near CD School, Maruti Kunj Road, Bhondsi, Haryana – 122102, India.<br />
              Helpline: 9068548152
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
