"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import {
  Phone,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function HeroSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const slides = IMAGES.hero;
  const totalSlides = slides.length;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) {
      nextSlide();
    } else if (diff < -50) {
      prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      aria-label="Home Appliance Repair Highlights"
      className="relative w-full h-[580px] sm:h-[640px] lg:h-[720px] bg-slate-950 overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides Background Images - Crystal Clear & Visually Dominant */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          }`}
        >
          <Image
            src={slide.url}
            alt={slide.alt}
            fill
            priority={index === 0}
            className="object-cover object-center scale-102 transition-transform duration-[6000ms] ease-out motion-reduce:transform-none"
            sizes="100vw"
            quality={90}
          />

          {/* Targeted Left Gradient: Keeps the appliance on the right 100% natural and bright */}
          <div className="absolute inset-0 bg-slate-950/60 sm:bg-transparent" />
          <div className="hidden sm:block absolute inset-y-0 left-0 w-full lg:w-[62%] bg-gradient-to-r from-slate-950/92 via-slate-950/70 to-transparent" />
          {/* Subtle bottom gradient to highlight pagination controls */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent pointer-events-none" />
        </div>
      ))}

      {/* Slide Foreground Content */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-2xl lg:max-w-xl space-y-4 sm:space-y-5">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-900/80 text-slate-200 text-xs font-normal border border-white/15 backdrop-blur-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
            <span>{slides[currentSlide].badge}</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300">Maruti Kunj Road, Bhondsi</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
            {slides[currentSlide].title}
          </h1>

          {/* Supporting Description */}
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal max-w-xl">
            {slides[currentSlide].subtitle}
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href={BUSINESS_INFO.telLink}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              aria-label={`Call ${BUSINESS_INFO.phoneFormatted}`}
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Call {BUSINESS_INFO.phoneFormatted}</span>
            </a>

            <a
              href={BUSINESS_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors duration-150 active:scale-[0.98]"
              aria-label="Inquire via WhatsApp"
            >
              <WhatsAppIcon className="w-4 h-4 fill-white" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>

          {/* Quick info row */}
          <div className="pt-3 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-300 border-t border-white/15">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Workshop: 46 Mayur Kunj, Bhondsi</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-400 shrink-0" />
              <span>{BUSINESS_INFO.hours.general}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute z-30 bottom-6 right-4 sm:right-8 flex items-center gap-2">
        <button
          type="button"
          onClick={prevSlide}
          className="p-2.5 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white border border-white/15 backdrop-blur-xs transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          className="p-2.5 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white border border-white/15 backdrop-blur-xs transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400"
          aria-label="Next slide"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Slide Indicators / Dots */}
      <div className="absolute z-30 bottom-6 left-4 sm:left-8 flex items-center gap-1.5">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-200 rounded-xs focus:outline-none ${
              index === currentSlide
                ? "w-6 h-1 bg-white"
                : "w-1.5 h-1 bg-white/30 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentSlide ? "true" : "false"}
          />
        ))}
      </div>
    </section>
  );
}
