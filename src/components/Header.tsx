"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Phone,
  Menu,
  X,
  ChevronDown,
  MapPin,
  Clock,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Handle escape key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white transition-shadow">
      {/* Top Utility Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span>46, Mayur Kunj, Maruti Kunj Road, Bhondsi, Haryana</span>
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>Mon - Sat: 9:00 AM - 8:00 PM</span>
            </span>
          </div>

          <div className="flex items-center gap-4 font-medium">
            <a
              href={BUSINESS_INFO.telLink}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
              aria-label={`Call ${BUSINESS_INFO.phoneFormatted}`}
            >
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>
            <span className="text-slate-600">|</span>
            <a
              href={BUSINESS_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#25D366] hover:text-emerald-300 transition-colors"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full border-b border-slate-100 transition-all ${
          scrolled ? "shadow-md bg-white/95 backdrop-blur-md" : "bg-white"
        }`}
        aria-label="Main Navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={closeMenus}
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Varsha Home Appliances - Home"
          >
            <div className="relative w-10 h-10 rounded-lg bg-slate-50 border border-slate-200/80 p-1 flex items-center justify-center shadow-2xs group-hover:border-slate-300 transition-colors">
              <Image
                src="/logo.png"
                alt="Varsha Home Appliances Logo"
                width={36}
                height={36}
                priority
                className="object-contain w-full h-full"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 leading-none">
                VARSHA
              </span>
              <span className="text-xs text-slate-500 font-medium mt-0.5">
                Home Appliances
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.path;
              if (link.submenu) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <Link
                      href={link.path}
                      onClick={closeMenus}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors ${
                        pathname.includes("service")
                          ? "text-blue-600 bg-blue-50"
                          : "text-slate-700 hover:text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      {link.name}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          servicesDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </Link>

                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 w-72 bg-white rounded-xl shadow-lg border border-slate-200 py-2.5 mt-1 z-50">
                        <div className="px-4 py-1.5 text-xs font-semibold text-slate-500">
                          Appliance Services
                        </div>
                        {link.submenu.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.path}
                            onClick={closeMenus}
                            className={`block px-4 py-2.5 text-sm transition-colors ${
                              pathname === sub.path
                                ? "text-blue-600 bg-blue-50 font-bold"
                                : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                            }`}
                          >
                            {sub.name}
                          </Link>
                        ))}
                        <div className="border-t border-slate-100 mt-2 pt-2 px-4">
                          <Link
                            href="/services"
                            onClick={closeMenus}
                            className="text-xs font-bold text-blue-600 hover:underline inline-flex items-center gap-1"
                          >
                            <span>View All Services</span>
                            <span>→</span>
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={closeMenus}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-blue-600 bg-blue-50 font-bold"
                      : "text-slate-700 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA Action Buttons */}
          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={BUSINESS_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors duration-150 active:scale-[0.98]"
              aria-label="Enquire via WhatsApp"
            >
              <WhatsAppIcon className="w-4 h-4 fill-emerald-600" />
              <span>WhatsApp</span>
            </a>

            <a
              href={BUSINESS_INFO.telLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg text-white bg-slate-900 hover:bg-slate-800 transition-colors duration-150 active:scale-[0.98]"
              aria-label={`Call ${BUSINESS_INFO.phone}`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call {BUSINESS_INFO.phoneFormatted}</span>
            </a>
          </div>

          {/* Mobile Action Controls: Direct Call & Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={BUSINESS_INFO.telLink}
              className="p-2.5 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors focus:outline-none"
              aria-label="Call directly"
            >
              <Phone className="w-5 h-5" />
            </a>
            <a
              href={BUSINESS_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-emerald-50 text-[#25D366] hover:bg-emerald-100 transition-colors focus:outline-none"
              aria-label="WhatsApp directly"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2.5 rounded-xl text-slate-800 hover:bg-slate-100 focus:outline-none"
              aria-label="Open mobile navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* FULL MOBILE SIDEBAR DRAWER (Slides smoothly from left) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          {/* Background Dark Overlay with Blur */}
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity animate-in fade-in duration-300"
            onClick={closeMenus}
            aria-hidden="true"
          />

          {/* Drawer Container */}
          <div className="fixed top-0 bottom-0 left-0 w-80 max-w-[85vw] bg-white shadow-2xl z-50 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-left duration-300 ease-out">
            <div>
              {/* Drawer Header */}
              <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <Link
                  href="/"
                  onClick={closeMenus}
                  className="flex items-center gap-2.5"
                  aria-label="Varsha Home Appliances"
                >
                  <div className="relative w-10 h-10 rounded-lg bg-white border border-slate-200 p-1 flex items-center justify-center shadow-xs">
                    <Image
                      src="/logo.png"
                      alt="Varsha Home Appliances Logo"
                      width={36}
                      height={36}
                      priority
                      className="object-contain w-full h-full"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-semibold tracking-tight text-slate-900 leading-none">
                      VARSHA
                    </span>
                    <span className="text-xs text-slate-500 font-medium mt-0.5">
                      Home Appliances
                    </span>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={closeMenus}
                  className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors focus:outline-none"
                  aria-label="Close navigation sidebar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links List */}
              <div className="p-4 space-y-1">
                <Link
                  href="/"
                  onClick={closeMenus}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-bold transition-colors ${
                    pathname === "/"
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <span>Home</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>

                <Link
                  href="/about-us"
                  onClick={closeMenus}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-bold transition-colors ${
                    pathname === "/about-us"
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <span>About Us</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>

                {/* Expandable Services Accordion in Mobile */}
                <div className="pt-1">
                  <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 text-slate-900">
                    <Link
                      href="/services"
                      onClick={closeMenus}
                      className="text-sm font-bold hover:text-blue-600 flex-1"
                    >
                      Our Services
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileServicesExpanded(!mobileServicesExpanded)}
                      className="p-1 rounded-md text-slate-500 hover:text-slate-900 focus:outline-none"
                      aria-label="Toggle services list"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          mobileServicesExpanded ? "rotate-180 text-blue-600" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {mobileServicesExpanded && (
                    <div className="mt-1 space-y-1 pl-3 py-1 border-l-2 border-blue-200 ml-3">
                      <Link
                        href="/chimney-repair-service"
                        onClick={closeMenus}
                        className={`block px-3 py-2 rounded-lg text-xs font-semibold ${
                          pathname === "/chimney-repair-service"
                            ? "bg-blue-50 text-blue-600 font-bold"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        Chimney Repair & Service
                      </Link>
                      <Link
                        href="/stove-repair-service"
                        onClick={closeMenus}
                        className={`block px-3 py-2 rounded-lg text-xs font-semibold ${
                          pathname === "/stove-repair-service"
                            ? "bg-blue-50 text-blue-600 font-bold"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        Gas Stove Repair & Service
                      </Link>
                      <Link
                        href="/hob-repair-service"
                        onClick={closeMenus}
                        className={`block px-3 py-2 rounded-lg text-xs font-semibold ${
                          pathname === "/hob-repair-service"
                            ? "bg-blue-50 text-blue-600 font-bold"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        Gas Hob Repair & Service
                      </Link>
                      <Link
                        href="/mixer-grinder-repair-service"
                        onClick={closeMenus}
                        className={`block px-3 py-2 rounded-lg text-xs font-semibold ${
                          pathname === "/mixer-grinder-repair-service"
                            ? "bg-blue-50 text-blue-600 font-bold"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        Mixer Grinder Repair & Service
                      </Link>
                    </div>
                  )}
                </div>

                <Link
                  href="/faq"
                  onClick={closeMenus}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-bold transition-colors ${
                    pathname === "/faq"
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <span>FAQ</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>

                <Link
                  href="/contact-us"
                  onClick={closeMenus}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-bold transition-colors ${
                    pathname === "/contact-us"
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <span>Contact Us</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              </div>
            </div>

            {/* Drawer Bottom Actions & Address */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 space-y-3">
              <div className="space-y-2">
                <a
                  href={BUSINESS_INFO.telLink}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-slate-900 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {BUSINESS_INFO.phoneFormatted}</span>
                </a>
                <a
                  href={BUSINESS_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>

              <div className="pt-2 text-[11px] text-slate-500 space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                  <span>Bhondsi Workshop:</span>
                </div>
                <p className="leading-tight text-slate-600">
                  46, Mayur Kunj, Maruti Kunj Road, Bhondsi (122102)
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
