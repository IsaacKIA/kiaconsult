import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  BookOpen,
} from "lucide-react";
import HeroCinematicBanner from "@/components/HeroCinematicBanner";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import EconomicArchitecture from "@/components/EconomicArchitecture";
import ImpactDashboard from "@/components/ImpactDashboard";
import FAQAccordion from "@/components/FAQAccordion";
import AfricanNetworkCanvas from "@/components/AfricanNetworkCanvas";
import CapitalSimulator from "@/components/CapitalSimulator";
import {
  nationalImpactTargets,
  platforms,
  services,
  siteConfig,
  whatsappMessages,
} from "@/lib/site-config";
import { getAllInsightsMeta } from "@/lib/insights-loader";
import { faqItems } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${siteConfig.legalName} — ${siteConfig.tagline}`,
  description:
    "KIA–Start Up Consult Ltd helps founders, SMEs, foreign investors, and institutions build compliant, bankable businesses across Ghana and West Africa.",
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function Home() {
  const featuredArticles = getAllInsightsMeta().slice(0, 3);

  return (
    <>
      {/* ─── 1. HERO & REAL LEADERSHIP PHOTOGRAPHY ───────────────────────── */}
      <div id="hero">
        <HeroCinematicBanner />
      </div>

      {/* ─── 2. EDITORIAL FLAGSHIP SERIES CALLOUT ─────────────────────────── */}
      <section className="border-b border-line bg-mist/70 py-4">
        <div className="container-kia flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded bg-ink text-gold-400 font-mono text-[10px] font-bold uppercase tracking-wider shrink-0">
              Latest Series
            </span>
            <p className="text-ink/85 font-medium">
              <strong>The Investment Environment Test (Days 1–6):</strong> Examining Ghana&rsquo;s
              Act 1173, market-entry costs, and investor readiness.
            </p>
          </div>
          <Link
            href="/insights/ghana-open-for-business-ready-for-investors-gipa-act-1173"
            className="inline-flex items-center gap-1.5 font-bold text-gold-deep hover:text-ink transition-colors shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Read Day 1 Analysis</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* ─── 3. CORE STORY: WHY KIA EXISTS & CEO PERSPECTIVE ──────────────── */}
      <section id="challenge" className="container-kia py-20 md:py-28 scroll-mt-24">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Left Column: Human Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div className="section-badge section-badge-gold">
              WHY WE EXIST
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.12] text-ink">
              Good businesses rarely fail for lack of effort.{" "}
              <span className="text-gold-deep">
                They stall on weak structure
              </span>{" "}
              and fragmented rules.
            </h2>

            <blockquote className="border-l-4 border-gold-500 pl-5 bg-gold-500/[0.04] py-3.5 pr-4 rounded-r-xl">
              <p className="text-base sm:text-lg text-ink/90 leading-relaxed italic font-medium">
                &ldquo;A certificate gives a company legal existence. Customers give it revenue. Good
                governance gives it discipline. But an enabling economy gives it the chance to
                become an institution.&rdquo;
              </p>
              <cite className="block mt-2 text-xs font-bold text-gold-deep not-italic">
                — Isaac Agya Koomson, Founder &amp; CEO
              </cite>
            </blockquote>

            <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
              From our operational base in Ajumako and Accra, we work directly with Ghanaian
              founders, diaspora entrepreneurs, and international companies entering West Africa.
              We handle the practical building blocks that turn ambition into durable companies:
              clean corporate incorporation under Act 992, GIPA Act 1173 entry compliance, separated
              financial records, digital adoption, and investment readiness.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={siteConfig.ceoProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-gold-deep hover:text-ink transition-colors group"
              >
                <span>Isaac Agya Koomson&rsquo;s Profile</span>
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <span className="text-line-dark hidden sm:inline">|</span>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink/70 hover:text-ink transition-colors"
              >
                <span>Read Our Story &amp; Advisory Board</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Clean Photography Without Stickers Covering the Photo */}
          <div className="lg:col-span-6 space-y-3">
            <div className="rounded-2xl overflow-hidden border border-line bg-paper p-2 shadow-lg">
              <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-black">
                <Image
                  src="/images/gdiw-keynote-speaking.jpg"
                  alt="Isaac Agya Koomson delivering keynote at Ghana Digital Innovation Week"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </div>
            <p className="text-xs text-ink/60 leading-relaxed px-1">
              <strong>Ghana Digital Innovation Week, Accra:</strong> Isaac Agya Koomson addressing
              founders, policymakers, and ecosystem partners on enterprise formalization and
              capital access.
            </p>
          </div>
        </div>
      </section>

      {/* ─── 4. FORUMS & ECOSYSTEM ENGAGEMENT BAR ─────────────────────────── */}
      <section className="border-y border-line bg-mist/40 py-10">
        <div className="container-kia">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-ink/65 font-bold">
                Public Forums, Media &amp; Policy Dialogues
              </p>
              <p className="text-xs text-ink/60 mt-1">
                Documented across our Events &amp; Executive Media Archive
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {[
                { label: "3i Africa Summit 2026", sub: "Fintech & Impact" },
                { label: "UNDP Dialogue", sub: "Financing for Development" },
                { label: "AETF.Ai 2025", sub: "Conference Speaker" },
                { label: "GDIW Keynote", sub: "Digital Innovation Week" },
                { label: "Business Tech Guide", sub: "National TV Broadcast" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href="/events"
                  className="px-4 py-2.5 rounded-xl border border-line bg-white hover:border-gold-deep transition-colors"
                >
                  <p className="text-xs font-bold text-ink">{item.label}</p>
                  <p className="text-[11px] text-ink/60">{item.sub}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4B. WEST & PAN-AFRICAN NETWORK CORRIDOR MAP ──────────────────── */}
      <section id="corridors" className="container-kia py-20 md:py-28 relative scroll-mt-24">
        <div className="max-w-3xl mb-12">
          <div className="section-badge section-badge-gold mb-4">
            REGIONAL TRADE &amp; CORRIDOR CONTEXT
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink leading-tight">
            Operating From Ghana Across West &amp; Continental Trade Corridors
          </h2>
          <div className="section-divider-gold mt-5 mb-5" />
          <p className="text-base text-ink/80 leading-relaxed">
            Explore key African commercial hubs—Accra, Lagos, Nairobi, Kigali, and Johannesburg—and
            how our advisory practices support cross-border market readiness under AfCFTA.
          </p>
        </div>

        <div className="rounded-2xl border border-line shadow-lg overflow-hidden">
          <AfricanNetworkCanvas />
        </div>
      </section>

      {/* ─── 5. 7-STAGE ADVISORY FRAMEWORK ──────────────────────────────── */}
      <section id="architecture" className="border-y border-gold-500/25 gold-aurora-bg py-20 md:py-28 text-white relative overflow-hidden scroll-mt-24">
        <div className="container-kia relative z-10">
          <div className="max-w-3xl mb-14">
            <div className="section-badge section-badge-gold-dark mb-4">
              OUR ADVISORY PROCESS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              From Policy &amp; Business Idea to Operating Enterprise
            </h2>
            <div className="section-divider-gold mt-5 mb-5" />
            <p className="text-base text-white/85 leading-relaxed max-w-2xl">
              Explore the seven practical stages we use to guide Ghanaian SMEs, foreign investors,
              and institutional partners from initial strategy to compliant operations.
            </p>
          </div>

          <EconomicArchitecture />
        </div>
      </section>

      {/* ─── 6. INTERACTIVE 2026 GHANA SETUP & COMPLIANCE CALCULATOR ──────── */}
      <section id="simulator" className="container-kia py-20 md:py-28 relative scroll-mt-24">
        <div className="max-w-3xl mb-12 relative z-10">
          <div className="section-badge section-badge-gold mb-4">
            PRACTICAL PLANNING TOOL
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
            2026 Ghana Business Setup &amp; Act 1173 Fee Estimator
          </h2>
          <div className="section-divider-gold mt-5 mb-5" />
          <p className="text-base text-ink/80 leading-relaxed">
            Select your founder profile, entity structure, and stated capital to calculate 2026 ORC
            registration fees, 1% capital duty, and GIPA Act 1173 obligations in seconds.
          </p>
        </div>

        <CapitalSimulator />
      </section>

      {/* ─── 7. SIX ADVISORY PRACTICES ────────────────────────────────────── */}
      <section id="practices" className="border-t border-line bg-mist/40 py-20 md:py-28 scroll-mt-24">
        <div className="container-kia">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div>
              <div className="section-badge section-badge-gold mb-3">OUR ADVISORY PRACTICES</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
                Six Core Areas of Practice
              </h2>
              <div className="section-divider-gold mt-4" />
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-sm font-bold text-gold-deep hover:text-ink transition-colors"
            >
              <span>Explore All Practices</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-white hover:border-gold-deep/50 hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <div className="h-1 w-full bg-gold-500/80" />

                <div className="p-7">
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-display text-3xl font-bold text-gold-deep">
                      {service.number}
                    </span>
                    <span className="text-[11px] text-ink/60 uppercase tracking-wider font-bold font-mono px-2.5 py-1 rounded-full bg-mist border border-line">
                      Practice {service.number}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink group-hover:text-gold-deep transition-colors duration-300 leading-snug">
                    <Link href={`/services/${service.id}`}>
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/80 line-clamp-3">
                    {service.problem}
                  </p>
                </div>

                <div className="p-7 pt-0 space-y-4">
                  <div className="bg-mist/70 border-l-4 border-gold-500 p-4 rounded-r-xl">
                    <p className="text-xs text-ink/85 leading-snug font-medium">
                      <strong className="text-ink font-bold">Outcome:</strong> {service.outcome}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-line/60">
                    <Link
                      href={`/services/${service.id}`}
                      className="text-xs font-bold text-ink hover:text-gold-deep inline-flex items-center gap-1 group/link"
                    >
                      <span>View Practice</span>
                      <ArrowRight className="h-3.5 w-3.5 text-gold-deep group-hover/link:translate-x-0.5 transition-transform" />
                    </Link>
                    <WhatsAppCTA message={service.ctaMessage} size="sm" variant="outline">
                      Consult
                    </WhatsAppCTA>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 8. INITIATIVES & DEVELOPMENT PROGRAMS ───────────────────────── */}
      <section id="platforms" className="border-y border-gold-500/25 gold-aurora-bg py-20 md:py-28 text-paper relative overflow-hidden scroll-mt-24">
        <div className="container-kia relative z-10">
          <div className="max-w-2xl mb-14">
            <div className="section-badge section-badge-gold-dark mb-4">INITIATIVES &amp; PROGRAMS</div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-paper leading-tight">
              Dedicated Programs for SMEs, Youth &amp; Women
            </h2>
            <div className="section-divider-gold mt-5 mb-5" />
            <p className="text-base text-white/85 leading-relaxed">
              Targeted program frameworks designed with partners to prepare youth founders, women-led
              enterprises, and green businesses for commercial finance and growth.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {platforms.map((platform) => (
              <div
                key={platform.id}
                className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.04] p-7 hover:border-gold-400/60 transition-colors"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-gold-300 transition-colors leading-snug">
                    <Link href={`/platforms/${platform.id}`}>
                      {platform.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wide text-gold-400 font-mono">
                    {platform.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/80">
                    {platform.problem}
                  </p>

                  <div className="mt-6 rounded-xl bg-black/50 p-4 border border-white/10 space-y-2">
                    <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-gold-400/90">
                      Multi-Year Program Targets
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      {platform.targets.slice(0, 2).map((t) => (
                        <div key={t.label}>
                          <span className="block font-display text-lg font-bold text-gold-300">
                            {t.value}
                          </span>
                          <span className="text-xs text-white/75 leading-tight block mt-0.5">
                            {t.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <Link
                    href={`/platforms/${platform.id}`}
                    className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-gold-400 hover:text-gold-200 transition-colors"
                  >
                    <span>Program Overview</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover/link:translate-x-1 transition-transform text-gold-400" />
                  </Link>
                  <WhatsAppCTA
                    message={whatsappMessages.platform(platform.name)}
                    size="sm"
                    variant="outline"
                  >
                    Partner
                  </WhatsAppCTA>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 9. LONG-TERM PROGRAM TARGETS ─────────────────────────────────── */}
      <section id="impact" className="container-kia py-20 md:py-28 scroll-mt-24">
        <ImpactDashboard
          heading="Long-Term Ecosystem Program Targets (15-Year Roadmap)"
          timeframe="2026–2041 Program Ambition (Cumulative Multi-Partner Goals)"
          items={nationalImpactTargets}
        />
      </section>

      {/* ─── 10. EXECUTIVE MEDIA SHOWCASE ────────────────────────────────── */}
      <section id="media" className="border-y border-line bg-gradient-to-b from-[#f5f5f2] to-white py-20 md:py-28 scroll-mt-28">
        <div className="container-kia">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <div className="section-badge section-badge-gold mb-3">EXECUTIVE DIPLOMATIC ARCHIVE</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
                On the Stage. In the Studio. At the Multilateral Table.
              </h2>
              <div className="section-divider-gold mt-4 mb-4" />
              <p className="text-sm sm:text-base text-ink/85 max-w-2xl">
                Isaac Agya Koomson convenes ministers, sovereign investors, and grassroots founders
                across Ghana and the continent.
              </p>
            </div>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-ink via-ink-soft to-ink hover:from-gold-deep hover:to-gold text-paper text-xs font-bold transition-all duration-300 shadow-md shrink-0 border border-gold-500/30"
            >
              <Camera className="w-4 h-4 text-gold-400 group-hover:text-ink transition-colors" />
              <span>View Full Media Archive (29 Photos)</span>
            </Link>
          </div>

          {/* 4 Featured Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                src: "/images/3i-africa-summit-executive-delegation.jpg",
                alt: "3i Africa Summit 2026 Executive Delegation",
                badge: "Fintech & Impact",
                title: "3i Africa Summit 2026 — Executive Delegation",
              },
              {
                src: "/images/undp-partnership-meeting.jpg",
                alt: "UNDP Partnership Dialogue",
                badge: "Multilateral Engagement",
                title: "UNDP Financing for Development",
              },
              {
                src: "/images/tv-studio-interview.jpg",
                alt: "Business Tech Guide Broadcast",
                badge: "Television Broadcast",
                title: "Business Tech Guide Studio Interview",
              },
              {
                src: "/images/gdiw-keynote-podium.jpg",
                alt: "Ghana Digital Innovation Week Keynote",
                badge: "National Keynote",
                title: "Ghana Digital Innovation Week Podium",
              },
            ].map((img) => (
              <Link
                key={img.title}
                href="/gallery"
                className="group relative rounded-2xl overflow-hidden border-2 border-gold-500/25 shadow-lg aspect-4/3 block hover:border-gold-500/60 transition-all duration-300"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-600 group-hover:scale-107"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/30 to-transparent group-hover:from-black/80 transition-all duration-300" />
                <div className="absolute bottom-4 left-4 right-4 text-white translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] font-mono text-gold-400 uppercase font-extrabold px-2 py-0.5 rounded bg-gold-500/25 border border-gold-500/40">
                    {img.badge}
                  </span>
                  <p className="text-sm font-semibold mt-2 leading-snug">{img.title}</p>
                </div>
                {/* Hover overlay arrow */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5 text-black" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 11. KIA INSIGHTS INTELLIGENCE ───────────────────────────────── */}
      <section id="insights" className="py-20 md:py-28 container-kia scroll-mt-28">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <div className="section-badge section-badge-gold mb-3">EXECUTIVE INTELLIGENCE</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
              Strategic Publications &amp; Analysis
            </h2>
            <div className="section-divider-gold mt-4" />
          </div>
          <Link
            href="/insights"
            className="group inline-flex items-center gap-2 text-sm font-bold text-gold-deep hover:text-gold-600 transition-colors"
          >
            <span>Read All Insights</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {featuredArticles.map((art, i) => (
            <article
              key={art.slug}
              className="insight-card-premium group flex flex-col justify-between overflow-hidden rounded-2xl"
            >
              <div>
                <div className="card-image-wrapper relative aspect-16/10 overflow-hidden bg-mist">
                  <Image
                    src={art.heroImage}
                    alt={art.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                  />
                  {/* Category overlay badge */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-gold-400 border border-gold-500/30">
                      {art.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs text-ink/75 mb-3 font-mono font-semibold">
                    <span>{art.publishedAt}</span>
                    <span>{art.readingTime}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink group-hover:text-gold-deep transition-colors duration-300 line-clamp-2 leading-snug">
                    <Link href={`/insights/${art.slug}`}>{art.title}</Link>
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink/85 line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-line/60 flex items-center justify-between">
                <span className="text-xs text-ink/75 font-semibold">{art.author.name}</span>
                <Link
                  href={`/insights/${art.slug}`}
                  className="group/link text-xs font-bold text-gold-deep hover:underline inline-flex items-center gap-1"
                >
                  <span>Read publication</span>
                  <ArrowRight className="h-3 w-3 group-hover/link:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─── 12. FAQ ACCORDION ───────────────────────────────────────────── */}
      <section id="faq" className="border-t border-line bg-gradient-to-b from-[#f8f8f5] to-white py-20 md:py-28 scroll-mt-28">
        {/* FAQPage JSON-LD — enables Google FAQ rich snippets directly in SERP */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqItems.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            }),
          }}
        />
        <div className="container-kia">
          <div className="max-w-2xl mb-14">
            <div className="section-badge section-badge-gold mb-3">GOVERNANCE &amp; ENGAGEMENT</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
              Frequently Asked Questions
            </h2>
            <div className="section-divider-gold mt-5 mb-5" />
            <p className="text-sm sm:text-base text-ink/85 leading-relaxed">
              Clear guidance on our institutional engagement frameworks, SME onboarding, and
              bilateral advisory structures.
            </p>
          </div>
          <FAQAccordion />
        </div>
      </section>

      {/* ─── 13. MASTER INSTITUTIONAL CONVERSION CTA ─────────────────────── */}
      <section id="contact-cta" className="relative overflow-hidden border-t border-gold-500/25 gold-aurora-bg py-24 text-paper md:py-32 scroll-mt-24">
        <div className="container-kia relative z-10 flex flex-col items-start gap-7">
          <div className="section-badge section-badge-gold-dark">
            WORK WITH KIA ADVISORY
          </div>
          <h2 className="max-w-3xl font-display text-3xl sm:text-5xl font-bold text-white leading-[1.1]">
            Ready to build or enter{" "}
            <span className="text-gold-300">the Ghanaian market properly?</span>
          </h2>
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-white/85">
            Whether you are formalizing a local venture, structuring an Act 1173 foreign investment,
            or designing an institutional enterprise program—speak directly with Isaac Agya Koomson
            and our advisory team.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="https://wa.me/233241332246?text=Hello%20Isaac%20%26%20KIA%20Team%2C%20I%20would%20like%20to%20discuss%20an%20enterprise%20or%20investment%20engagement."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gold-400 hover:bg-gold-300 text-black font-bold text-sm sm:text-base transition-colors shadow-md"
            >
              <span>Start a Conversation on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-full border border-gold-400/50 bg-black/50 hover:bg-white/10 px-7 py-4 text-sm font-semibold text-gold-300 hover:text-white transition-colors"
            >
              <span>Submit a Formal Enquiry</span>
              <ArrowRight className="h-4 w-4 text-gold-400" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
