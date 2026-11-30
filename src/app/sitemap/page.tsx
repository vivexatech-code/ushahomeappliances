import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Wrench,
  ShieldCheck,
  ChevronRight,
  Home,
} from "lucide-react";
import { generatePageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = generatePageMetadata({
  title: "HTML Sitemap | All Pages - Varsha Home Appliances",
  description:
    "Complete HTML sitemap of Varsha Home Appliances. Access all service categories, local service pages for Bhondsi, Maruti Kunj, Sohna, and Gurgaon, and customer support resources.",
  path: "/sitemap",
  keywords: ["Sitemap Varsha Home Appliances", "Website directory appliance repair"],
});

export default function SitemapPage() {
  const sections = [
    {
      title: "Main Website Pages",
      icon: Home,
      description: "Core company information, general repair overview, and customer contact channels.",
      links: [
        { name: "Home Page", path: "/", description: "Homepage featuring services overview, process, and business information." },
        { name: "About Us", path: "/about-us", description: "Learn about our company background, service philosophy, and technician values." },
        { name: "Contact Us", path: "/contact-us", description: "Direct telephone numbers, WhatsApp chat link, verified address, and workshop map." },
        { name: "All Services Directory", path: "/services", description: "Comprehensive directory of our four specialized kitchen appliance repair offerings." },
      ],
    },
    {
      title: "Dedicated Appliance Repair Pages",
      icon: Wrench,
      description: "In-depth guides for specific kitchen appliances with problem diagnosis and technical solutions.",
      links: [
        { name: "Kitchen Chimney Repair & Service", path: "/chimney-repair-service", description: "Suction restoration, motor troubleshooting, baffle filter cleaning, and duct clearing." },
        { name: "Gas Stove Repair & Service", path: "/stove-repair-service", description: "Brass burner cleaning, low flame tuning, knob repair, and gas leakage prevention." },
        { name: "Gas Hob Repair & Service", path: "/hob-repair-service", description: "Electronic pulse spark repair, microswitch servicing, and flame-failure thermocouple checks." },
        { name: "Mixer Grinder Repair & Service", path: "/mixer-grinder-repair-service", description: "Universal motor overhauls, drive coupler renewal, jar bush leak repairs, and blade balance." },
      ],
    },
    {
      title: "Local Area & SEO Location Pages",
      icon: MapPin,
      description: "Localized repair coverage dispatched from our central workshop in Bhondsi.",
      links: [
        { name: "Chimney Repair in Bhondsi", path: "/chimney-repair-in-bhondsi", description: "Doorstep chimney servicing and filter degreasing for homes across Bhondsi." },
        { name: "Gas Stove Repair in Bhondsi", path: "/stove-repair-in-bhondsi", description: "Local burner cleaning and gas stove repairs across Bhondsi and Mayur Kunj." },
        { name: "Gas Hob Repair in Bhondsi", path: "/hob-repair-in-bhondsi", description: "Built-in kitchen hob spark ignition and burner repair in Bhondsi." },
        { name: "Mixer Grinder Repair in Bhondsi", path: "/mixer-grinder-repair-in-bhondsi", description: "Fast motor repair, coupler parts, and jar repairs for Bhondsi households." },
        { name: "Home Appliance Repair in Bhondsi", path: "/home-appliance-repair-in-bhondsi", description: "Full local appliance hub for Bhondsi (122102) from our Maruti Kunj Road center." },
        { name: "Home Appliance Repair in Maruti Kunj", path: "/home-appliance-repair-in-maruti-kunj", description: "Prompt doorstep visits for residents in neighboring Maruti Kunj." },
        { name: "Home Appliance Repair in Sohna", path: "/home-appliance-repair-in-sohna", description: "Scheduled appliance repairs along the Sohna Road corridor and townships." },
        { name: "Home Appliance Repair in Gurgaon", path: "/home-appliance-repair-in-gurgaon", description: "Doorstep service for southern Gurgaon high-rises and residential sectors." },
      ],
    },
    {
      title: "Customer Support & Legal Policies",
      icon: ShieldCheck,
      description: "Frequently asked questions, privacy protections, terms of service, and directory.",
      links: [
        { name: "Frequently Asked Questions (FAQ)", path: "/faq", description: "Comprehensive answers to common appliance repair and booking questions." },
        { name: "Privacy Policy", path: "/privacy-policy", description: "How we protect personal information gathered during phone and WhatsApp inquiries." },
        { name: "Terms and Conditions", path: "/terms-and-conditions", description: "Guidelines governing service requests, doorstep visits, and parts warranties." },
        { name: "HTML Sitemap", path: "/sitemap", description: "Complete categorized directory of all 20 pages on this website." },
      ],
    },
  ];

  return (
    <div>
      <Breadcrumbs items={[{ name: "Sitemap", url: "/sitemap" }]} />

      <section className="relative bg-slate-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.sections.aboutHero}
            alt="Website Index - Varsha Home Appliances"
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
              Website index
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Complete HTML Sitemap
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Browse our full directory of 20 unique pages across service guides, local community pages, and legal information.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <div
                key={section.title}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5"
              >
                <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">{section.title}</h2>
                    <p className="text-xs text-slate-500 mt-0.5">{section.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {section.links.map((link) => (
                    <Link
                      key={link.path}
                      href={link.path}
                      className="p-3.5 sm:p-4 rounded-lg border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-slate-300 transition-colors duration-150 group flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                            {link.name}
                          </span>
                          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed font-normal">
                          {link.description}
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 mt-3 pt-2 border-t border-slate-200/50 block">
                        {link.path}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
