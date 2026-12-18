"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Maximize2,
  X,
  Calendar,
  MapPin,
  Calculator,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export interface HeroSlide {
  id: string;
  image: string;
  badge: string;
  badgeType: "live" | "keynote" | "broadcast" | "summit" | "impact";
  title: string;
  event: string;
  theme: string;
  location: string;
  year: string;
  audience: string;
  statHighlight: {
    value: string;
    label: string;
  };
  accentColor: string;
  quote: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "3i-africa-summit",
    image: "/images/3i-africa-summit-executive-delegation.jpg",
    badge: "CONTINENTAL FINTECH SUMMIT",
    badgeType: "summit",
    title: "3i Africa Summit 2026",
    event: "Bank of Ghana, GhIPSS & GFTN Continental Summit",
    theme: "The Next Frontier: Shaping Africa's Fintech Future — Innovation, Investment & Impact",
    location: "Accra International Conference Centre",
    year: "2026",
    audience: "Central Bank Governors, Regulators & Global Investors",
    statHighlight: {
      value: "3i Framework",
      label: "Innovation · Investment · Impact",
    },
    accentColor: "#f59e0b",
    quote:
      "Unlocking Africa's fintech future requires interconnecting payment architecture, regulatory foresight, and sovereign enterprise capital.",
  },
  {
    id: "aetf-stage",
    image: "/images/aetf-ai-conference-stage.jpg",
    badge: "CONTINENTAL STAGE KEYNOTE",
    badgeType: "summit",
    title: "AETF.Ai Continental Summit",
    event: "Africa Education Technology & AI Conference",
    theme: "AI for Africa: Unlocking Opportunities for Innovation & Sovereign Growth",
    location: "Accra International Conference Centre",
    year: "2025",
    audience: "1,200+ Ministers, Investors & Builders",
    statHighlight: {
      value: "14 Nations",
      label: "Multilateral Delegation",
    },
    accentColor: "#38bdf8", // Cyan / AI tech glow
    quote:
      "Transforming African potential into sovereign economic value requires deep institutional architecture, not isolated pilot projects.",
  },
  {
    id: "gdiw-keynote",
    image: "/images/gdiw-keynote-podium.jpg",
    badge: "NATIONAL POLICY PODIUM",
    badgeType: "keynote",
    title: "Ghana Digital Innovation Week",
    event: "National Innovation & Digital Transformation Keynote",
    theme: "Catalysing Change: Enterprise Innovation at the Centre of Development",
    location: "Grand Arena, Accra",
    year: "2025",
    audience: "Ecosystem Leaders & Tech Pioneers",
    statHighlight: {
      value: "320+ SMEs",
      label: "Targeted for Capital Linkage",
    },
    accentColor: "#ffd700", // Imperial Gold
    quote:
      "When we formalize high-growth enterprises and syndicate cross-border capital, Africa becomes an economic powerhouse.",
  },
  {
    id: "tv-broadcast",
    image: "/images/tv-studio-interview.jpg",
    badge: "NATIONAL PRIME BROADCAST",
    badgeType: "broadcast",
    title: "Business Tech Guide Television",
    event: "National Television Strategic Broadcast",
    theme: "Demystifying Enterprise Formalization, Blended Capital & Continental Scale",
    location: "National Broadcast Studios",
    year: "2025",
    audience: "350,000+ Broadcast Viewers",
    statHighlight: {
      value: "350K+ Reach",
      label: "Pan-African Viewership",
    },
    accentColor: "#f43f5e", // Rose / Broadcast Live
    quote:
      "Bridging the disconnect between raw talent and institutional balance sheets is the defining mission of our generation.",
  },
  {
    id: "executive-panel",
    image: "/images/executive-panel-discussion.jpg",
    badge: "EXECUTIVE ROUNDTABLE",
    badgeType: "live",
    title: "High-Stakes Capital Syndication",
    event: "Executive Governance & Sovereign Development Summit",
    theme: "Deploying Blended Capital Across AfCFTA Cross-Border Trade Corridors",
    location: "Executive Dialogue Council",
    year: "2025",
    audience: "Institutional Allocators & DFIs",
    statHighlight: {
      value: "$2.5M+",
      label: "Syndicated Pipeline Focus",
    },
    accentColor: "#10b981", // Emerald Capital
    quote:
      "Capital without institutional governance dissipates; governance with syndicated capital creates enduring sovereign equity.",
  },
  {
    id: "workshop-audience",
    image: "/images/workshop-speaker-audience.jpg",
    badge: "HUMAN CAPITAL ACCELERATOR",
    badgeType: "impact",
    title: "Adwuma Enterprise Masterclass",
    event: "Pan-African Enterprise & Human Capital Acceleration",
    theme: "Scaling Next-Generation African Founders Into Bankable Global Enterprises",
    location: "Enterprise Innovation Hub",
    year: "2025",
    audience: "High-Growth Founders & Operators",
    statHighlight: {
      value: "4,500+",
      label: "Founders & Leaders Mobilized",
    },
    accentColor: "#f59e0b", // Solar Amber
    quote:
      "Empowering African founders with institutional discipline transforms grassroots passion into continental scale.",
  },
];

const PRACTICE_PILLARS = [
  {
    value: "Act 992 & 151",
    label: "Company & Business Setup",
    note: "Sole Prop, Ltd, PLC, NGOs & Amendments",
  },
  {
    value: "GIPA Act 1173",
    label: "Foreign Market Entry",
    note: "Trading, Non-Trading & Quotas",
  },
  {
    value: "6 Practices",
    label: "SME & Capital Readiness",
    note: "Financial Records, Tax & Advisory",
  },
  {
    value: "Ajumako & Accra",
    label: "Grounded in Ghana",
    note: "Serving Local & Diaspora Founders",
  },
];

const SLIDE_DURATION_MS = 6500;

export default function HeroCinematicBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Touch tracking for mobile swipe
  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);

  const activeSlide = HERO_SLIDES[currentIndex];

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    setProgress(0);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    setProgress(0);
  }, []);

  const handleSelectSlide = (idx: number) => {
    setCurrentIndex(idx);
    setProgress(0);
  };

  // Timer loop for smooth progress and auto-advance
  useEffect(() => {
    if (!isPlaying || lightboxOpen) return;

    const intervalTime = 50;
    const step = (intervalTime / SLIDE_DURATION_MS) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isPlaying, lightboxOpen, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxOpen) {
        if (e.key === "Escape") setLightboxOpen(false);
        if (e.key === "ArrowRight") handleNext();
        if (e.key === "ArrowLeft") handlePrev();
        return;
      }
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, handleNext, handlePrev]);

  // Touch swipe handling
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current === null || touchEndXRef.current === null) return;
    const diff = touchStartXRef.current - touchEndXRef.current;
    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  return (
    <>
      <section
        className="relative overflow-hidden border-b border-gold-500/30 gold-aurora-bg text-paper pt-10 pb-16 md:pt-16 md:pb-24"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Continental Leadership & Flagship Banner"
      >
        {/* Dynamic ambient color radiance tuned to active slide */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[750px] transition-all duration-1000 blur-3xl opacity-75"
          style={{
            background: `radial-gradient(ellipse at top, ${activeSlide.accentColor}33, rgba(201,162,39,0.14) 40%, transparent 75%)`,
          }}
        />

        {/* Ambient floating flares */}
        <div className="pointer-events-none absolute -left-48 top-1/4 w-[520px] h-[520px] bg-[radial-gradient(circle,_rgba(245,158,11,0.22),_transparent_70%)] blur-3xl" />
        <div className="pointer-events-none absolute -right-48 top-1/3 w-[520px] h-[520px] bg-[radial-gradient(circle,_rgba(255,215,0,0.24),_transparent_70%)] blur-3xl" />

        {/* Architectural grid overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        <div className="container-kia relative z-10">
          {/* ─── EDITORIAL LOCATION EYEBROW ─── */}
          <div className="flex justify-center mb-6 animate-fade-down">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/8 border border-gold-500/35 text-gold-300 text-[11px] sm:text-xs font-mono font-semibold tracking-wider uppercase">
              <span>Accra &amp; Ajumako, Ghana · Enterprise Advisory &amp; Policy Research</span>
            </div>
          </div>

          {/* ─── MAIN HEADLINE & NARRATIVE ─── */}
          <div className="text-center max-w-4xl mx-auto mb-10 md:mb-12">
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[4rem] xl:text-[4.35rem] font-bold tracking-tight text-white leading-[1.08] animate-fade-up">
              Practical Business Architecture &amp;{" "}
              <span className="text-gold-300 block sm:inline">
                Investment Advisory in Ghana.
              </span>
            </h1>

            <p className="mt-5 text-sm sm:text-lg md:text-xl text-white/85 max-w-3xl mx-auto leading-relaxed font-normal animate-fade-up delay-200">
              Led by Isaac Agya Koomson, KIA–Start Up Consult helps Ghanaian founders build
              bankable companies, guides foreign investors through Act 992 and GIPA Act 1173
              market entry, and publishes original research on business readiness.
            </p>

            {/* Clear Human CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4 animate-fade-up delay-400">
              <a
                href="https://wa.me/233241332246?text=Hello%20Isaac%20%26%20KIA%20Team%2C%20I%20would%20like%20to%20schedule%20a%20consultation%20regarding%20business%20setup%20or%20advisory."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gold-400 hover:bg-gold-300 text-black font-bold text-xs sm:text-sm transition-colors shadow-md"
              >
                <span>Speak With Our Advisory Desk</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href="#simulator"
                className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-black/60 hover:bg-white/10 px-6 py-3.5 text-xs sm:text-sm font-semibold text-gold-300 hover:text-white transition-colors"
              >
                <Calculator className="w-4 h-4 text-gold-400" />
                <span>2026 Setup &amp; Fee Estimator</span>
              </a>

              <Link
                href="/insights"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 px-5 py-3.5 text-xs sm:text-sm font-semibold text-white/90 hover:text-white transition-colors"
              >
                <span>Read The Investment Test</span>
              </Link>
            </div>
          </div>

          {/* ─── REAL FIELD & STAGE PHOTOGRAPHY ─── */}
          <div className="relative max-w-6xl mx-auto animate-fade-up delay-500">
            <div className="relative rounded-2xl md:rounded-3xl p-[1px] bg-gold-500/35 shadow-2xl">
              {/* Main Showcase Viewport */}
              <div
                className="relative aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/10] lg:aspect-[2/1] w-full overflow-hidden rounded-[15px] sm:rounded-[23px] bg-black select-none group cursor-pointer"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onClick={() => setLightboxOpen(true)}
              >
                {/* ── REAL STAGE PHOTOS WITH SMOOTH CROSSFADE ── */}
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <div
                      key={slide.id}
                      className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                        isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                      }`}
                      aria-hidden={!isActive}
                    >
                      <div className="relative w-full h-full overflow-hidden">
                        <Image
                          src={slide.image}
                          alt={`${slide.title} — ${slide.event}`}
                          fill
                          priority={idx === 0}
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1200px"
                          className="object-cover object-center transition-transform duration-700"
                        />
                      </div>
                    </div>
                  );
                })}

                {/* ── CLEAN BOTTOM GRADIENT FOR CAPTION READABILITY ── */}
                <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

                {/* ── TOP LEFT: CLEAN PHOTO CONTEXT TAG ── */}
                <div className="absolute top-3 sm:top-5 left-3 sm:left-6 z-30 pointer-events-none">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-black/75 backdrop-blur-sm border border-white/15 text-gold-300 text-[10px] sm:text-xs font-mono font-semibold tracking-wider uppercase">
                    {activeSlide.badge}
                  </div>
                </div>

                {/* ── BOTTOM CAPTION BAR ── */}
                <div className="absolute bottom-3 sm:bottom-6 inset-x-3 sm:inset-x-6 z-30 pointer-events-none">
                  <div className="max-w-3xl space-y-1 sm:space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-mono text-gold-300 font-semibold">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-gold-400" />
                        {activeSlide.location}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-gold-400" />
                        {activeSlide.year}
                      </span>
                    </div>

                    <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-white leading-tight drop-shadow-md">
                      {activeSlide.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-white/85 line-clamp-2 max-w-2xl">
                      {activeSlide.theme}
                    </p>
                  </div>
                </div>

                {/* ── HOVER HINT ON DESKTOP ── */}
                <div className="pointer-events-none absolute inset-0 z-25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="px-4 py-2 rounded-full bg-black/80 backdrop-blur-md border border-gold-400/70 text-gold-300 text-xs font-semibold shadow-2xl flex items-center gap-2">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Click anywhere to inspect full-size image</span>
                  </div>
                </div>

                {/* ── ARROW NAVIGATION BUTTONS ── */}
                <div
                  className="absolute inset-y-0 inset-x-2 sm:inset-x-4 z-30 flex items-center justify-between pointer-events-none"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    aria-label="Previous slide"
                    className="pointer-events-auto w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/70 hover:bg-black/90 border border-gold-400/50 hover:border-gold-300 text-gold-300 hover:text-white flex items-center justify-center backdrop-blur-md shadow-[0_0_20px_rgba(0,0,0,0.8)] transition-all hover:scale-110 active:scale-95"
                  >
                    <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    aria-label="Next slide"
                    className="pointer-events-auto w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/70 hover:bg-black/90 border border-gold-400/50 hover:border-gold-300 text-gold-300 hover:text-white flex items-center justify-center backdrop-blur-md shadow-[0_0_20px_rgba(0,0,0,0.8)] transition-all hover:scale-110 active:scale-95"
                  >
                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </div>
              </div>
            </div>

            {/* ─── INTERACTIVE SLIDE CONTROLLER & PROGRESS TRACK ─── */}
            <div className="mt-4 sm:mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Left: Play / Pause & Slide Counter */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-8 h-8 rounded-full border border-gold-500/40 bg-black/60 hover:bg-gold-500/20 text-gold-300 flex items-center justify-center transition-all hover:scale-105"
                  title={isPlaying ? "Pause autoplay" : "Start autoplay"}
                  aria-label={isPlaying ? "Pause autoplay" : "Start autoplay"}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                </button>
                <span className="text-xs font-mono font-bold text-gold-300/90">
                  {String(currentIndex + 1).padStart(2, "0")} / {String(HERO_SLIDES.length).padStart(2, "0")}
                </span>
                <span className="text-xs text-white/50 hidden sm:inline">•</span>
                <span className="text-xs text-white/70 hidden sm:inline">
                  Real Keynote & Leadership Photography
                </span>
              </div>

              {/* Center / Right: Interactive Thumbnails & Progress Bars */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 sm:gap-2.5 w-full md:w-auto">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={slide.id}
                      onClick={() => handleSelectSlide(idx)}
                      className={`relative text-left p-2 sm:p-2.5 rounded-xl border transition-all duration-300 group overflow-hidden ${
                        isActive
                          ? "bg-black/90 border-gold-400 shadow-[0_0_20px_rgba(255,215,0,0.35)] scale-[1.02]"
                          : "bg-black/50 border-white/10 hover:border-gold-500/40 hover:bg-black/70 opacity-70 hover:opacity-100"
                      }`}
                      aria-label={`Jump to slide ${idx + 1}: ${slide.title}`}
                    >
                      {/* Active Progress Bar Strip */}
                      {isActive && (
                        <div
                          className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-gold-400 to-[#fff3a8] transition-all duration-100 ease-linear rounded-full"
                          style={{ width: `${progress}%` }}
                        />
                      )}

                      <div className="flex items-center gap-2">
                        {/* Mini square thumbnail */}
                        <div className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-lg overflow-hidden shrink-0 border border-white/20">
                          <Image
                            src={slide.image}
                            alt={`${slide.title} thumbnail — Isaac Agya Koomson at ${slide.location}, ${slide.year}`}
                            fill
                            sizes="32px"
                            className="object-cover"
                          />
                        </div>

                        {/* Title text */}
                        <div className="hidden lg:block">
                          <p
                            className={`text-[11px] font-bold truncate max-w-[130px] ${
                              isActive ? "text-gold-300" : "text-white/80 group-hover:text-white"
                            }`}
                          >
                            {slide.title}
                          </p>
                          <p className="text-[9px] text-white/50 truncate max-w-[130px]">
                            {slide.year} · {slide.location.split(",")[0]}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ─── CORE PRACTICE PILLARS STRIP ─── */}
            <div className="mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-6 border-t border-white/12 text-left">
              {PRACTICE_PILLARS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 sm:p-5 rounded-xl border border-white/10 bg-white/[0.03]"
                >
                  <span className="text-base sm:text-lg font-mono font-bold text-gold-300 block">
                    {stat.value}
                  </span>
                  <span className="block text-xs sm:text-sm font-semibold text-white mt-1 leading-snug">
                    {stat.label}
                  </span>
                  <span className="block text-[11px] text-white/60 mt-1 leading-snug">
                    {stat.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FULLSCREEN LIGHTBOX FOR HIGH-DEFINITION STAGE PHOTOGRAPHY ─── */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-8 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="High Definition Stage Image Lightbox"
        >
          {/* Close button */}
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-gold-300 transition-all border border-white/20 shadow-2xl"
            aria-label="Close image viewer"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-black/70 hover:bg-gold-500/20 text-gold-300 hover:text-white transition-all border border-gold-400/50"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-black/70 hover:bg-gold-500/20 text-gold-300 hover:text-white transition-all border border-gold-400/50"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          {/* Lightbox Content Container */}
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[70vh] rounded-2xl overflow-hidden border-2 border-gold-400/60 shadow-[0_0_80px_rgba(255,215,0,0.3)]">
              <Image
                src={activeSlide.image}
                alt={activeSlide.title}
                fill
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="object-contain bg-black"
                priority
              />
            </div>

            {/* Lightbox caption & institutional context */}
            <div className="mt-4 sm:mt-6 w-full text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-black/60 border border-gold-500/30">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-gold-400/20 border border-gold-400/40 text-gold-300 text-xs font-mono font-bold mb-1">
                  {activeSlide.badge} · {activeSlide.year}
                </span>
                <h3 className="font-display text-lg sm:text-2xl font-bold text-white">
                  {activeSlide.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 max-w-2xl mt-0.5">
                  {activeSlide.theme} — {activeSlide.location}
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-3">
                <a
                  href="/gallery"
                  className="px-5 py-2.5 rounded-full bg-gold-400 text-black font-bold text-xs sm:text-sm hover:bg-gold-300 transition-colors"
                >
                  View Full Media Archive
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
