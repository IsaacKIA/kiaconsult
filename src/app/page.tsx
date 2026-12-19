import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import HeroCinematicBanner from "@/components/HeroCinematicBanner";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import FAQAccordion from "@/components/FAQAccordion";
import CapitalSimulator from "@/components/CapitalSimulator";
import ClientEngagementsSection from "@/components/ClientEngagementsSection";
import {
  services,
  platforms,
  siteConfig,
  faqItems,
} from "@/lib/site-config";
import { getAllInsightsMeta } from "@/lib/insights-loader";

export const metadata: Metadata = {
  title: `${siteConfig.legalName} — ${siteConfig.tagline}`,
  description:
    "KIA–Start Up Consult Ltd helps founders, SMEs, foreign investors, and institutions register, structure, and grow compliant businesses in Ghana and West Africa.",
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function Home() {
  const latestArticles = getAllInsightsMeta().slice(0, 3);

  return (
    <>
      {/* ─── 1. HERO & REAL STAGE PHOTOGRAPHY ────────────────────────────── */}
      <div id="hero">
        <HeroCinematicBanner />
      </div>

      {/* ─── 2. RESEARCH SERIES SPOTLIGHT ────────────────────────────────── */}
      <section className="border-b border-line bg-mist/60 py-4">
        <div className="container-kia flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded bg-ink text-gold-400 font-mono text-[10px] font-bold uppercase tracking-wider shrink-0">
              Latest Investigation
            </span>
            <p className="text-ink/85 font-medium">
              <strong>The Investment Environment Test (Days 1–6):</strong> Testing Ghana&rsquo;s
              Act 1173, foreign setup costs, and institutional readiness.
            </p>
          </div>
          <Link
            href="/insights/ghana-open-for-business-ready-for-investors-gipa-act-1173"
            className="inline-flex items-center gap-1.5 font-bold text-gold-deep hover:text-ink transition-colors shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Read the Series</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* ─── 3. FOUNDER'S NOTE: WHY WE STARTED KIA ───────────────────────── */}
      <section id="story" className="container-kia py-16 md:py-24 scroll-mt-24">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-6 bg-gold-deep" aria-hidden="true" />
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-gold-deep">
                Why We Started KIA
              </p>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.15] text-ink">
              Most Ghanaian businesses do not struggle for lack of hustle.{" "}
              <span className="text-gold-deep">They get stuck on paperwork, governance,</span>{" "}
              and unclear rules.
            </h2>

            <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
              Every week—from our desk in Ajumako to meetings across Accra—we meet hardworking
              traders, tech founders, diaspora returnees, and foreign companies running into the
              same wall. A business starts informally, mixes personal and company money, misses
              ORC or GRA filings, or gets sent from one government office to another without a clear
              checklist.
            </p>

            <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
              I founded KIA–Start Up Consult Ltd in 2021 to fix the practical gap between ambition
              and execution. We handle company registration under Act 992, guide foreign entry under
              GIPA Act 1173, clean up SME records so banks can lend to them, and hold public
              institutions accountable through plain-English research.
            </p>

            <blockquote className="border-l-4 border-gold-500 pl-5 py-2 my-2">
              <p className="text-sm sm:text-base text-ink/90 italic leading-relaxed">
                &ldquo;A certificate gives a company legal existence. Customers give it revenue.
                Good governance gives it discipline. Our job is helping founders put all three in
                place.&rdquo;
              </p>
              <cite className="block mt-2 text-xs font-bold text-ink/70 not-italic">
                — Isaac Agya Koomson, Founder &amp; CEO
              </cite>
            </blockquote>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-ink hover:text-gold-deep transition-colors"
              >
                <span>Our Story &amp; 9-Member Advisory Board</span>
                <ArrowRight className="h-4 w-4 text-gold-deep" />
              </Link>
              <a
                href={siteConfig.ceoProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-ink/65 hover:text-ink transition-colors"
              >
                <span>Isaac&rsquo;s Executive Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="rounded-2xl overflow-hidden border border-line bg-[#fdfcf9] p-2 shadow-sm">
              <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-black">
                <Image
                  src="/images/gdiw-keynote-speaking.jpg"
                  alt="Isaac Agya Koomson speaking at Ghana Digital Innovation Week in Accra"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-ink/60">
              <span>
                <strong>Accra:</strong> Speaking on SME formalization &amp; funding access at Ghana
                Digital Innovation Week.
              </span>
              <Link href="/gallery" className="font-semibold text-gold-deep hover:underline">
                View Gallery &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. HOW WE HELP CLIENTS (6 PRACTICES + PROGRAMS LINK) ─────────── */}
      <section id="practices" className="border-y border-line bg-mist/40 py-16 md:py-24 scroll-mt-24">
        <div className="container-kia">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 mb-2">
                <span className="h-px w-6 bg-gold-deep" aria-hidden="true" />
                <p className="text-xs font-mono font-bold uppercase tracking-widest text-gold-deep">
                  How We Work
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
                Advisory Services &amp; Enterprise Programs
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ink/75 leading-relaxed">
                From SME restructuring, accounting cleanup, and capital preparation to Ghana
                company incorporation and digital adoption, start with the practice that fits your
                stage.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/services"
                className="px-4 py-2 rounded-full bg-ink text-white hover:bg-gold-deep hover:text-black text-xs font-bold transition-colors"
              >
                Explore All 6 Practices
              </Link>
              <Link
                href="/services/business-registration-ghana"
                className="px-4 py-2 rounded-full border border-line bg-white hover:border-ink text-xs font-semibold text-ink transition-colors"
              >
                ORC Registration Desk &rarr;
              </Link>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-line border-t-2 border-t-line hover:border-t-gold-deep bg-[#fdfcf9] p-7 hover:border-gold-deep/40 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-250"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-gold-deep">
                      {service.number}
                    </span>
                    <Link
                      href={`/services/${service.id}`}
                      className="text-xs font-semibold text-ink/50 group-hover:text-gold-deep transition-colors"
                    >
                      Details &rarr;
                    </Link>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink group-hover:text-gold-deep transition-colors leading-snug">
                    <Link href={`/services/${service.id}`}>{service.title}</Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">{service.problem}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-line/60 flex items-center justify-between gap-2">
                  <span className="text-xs text-ink/60 line-clamp-1">{service.outcome}</span>
                  <WhatsAppCTA message={service.ctaMessage} size="sm" variant="outline">
                    Ask
                  </WhatsAppCTA>
                </div>
              </div>
            ))}
          </div>

          {/* Dedicated Initiatives Strip */}
          <div className="mt-10 rounded-2xl border border-line bg-[#fdfcf9] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-gold-deep">
                Dedicated Initiatives
              </p>
              <h3 className="font-display text-xl font-bold text-ink">
                Youth, Women, SME &amp; Green Enterprise Programs
              </h3>
              <p className="text-xs sm:text-sm text-ink/75 leading-relaxed">
                Alongside client advisory, KIA runs five targeted initiatives—{" "}
                {platforms.map((p, idx) => (
                  <span key={p.id}>
                    <Link
                      href={`/platforms/${p.id}`}
                      className="font-semibold text-ink underline decoration-gold-500/60 hover:text-gold-deep"
                    >
                      {p.name}
                    </Link>
                    {idx < platforms.length - 1 ? ", " : "."}
                  </span>
                ))}
              </p>
            </div>
            <Link
              href="/platforms"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ink/20 bg-mist/60 hover:border-ink text-xs font-bold text-ink shrink-0 transition-colors"
            >
              <span>Explore All 5 Initiatives</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── 5. INTERACTIVE 2026 GHANA SETUP & ACT 1173 FEE ESTIMATOR ───────── */}
      <section id="simulator" className="container-kia py-16 md:py-24 scroll-mt-24">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2.5 mb-2">
            <span className="h-px w-6 bg-gold-deep" aria-hidden="true" />
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-gold-deep">
              Interactive Planning Tool
            </p>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
            Calculate Your 2026 Ghana Registration &amp; GIPA Costs
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink/75 leading-relaxed">
            Built directly from official 2026 ORC schedules and GIPA Act 1173 rules. Select your
            ownership type and capital currency (GH₵ for local founders, US$ for foreign
            investors) to see exact fees and requirements.
          </p>
        </div>

        <CapitalSimulator />
      </section>

      {/* ─── 5B. REPRESENTATIVE CLIENT ENGAGEMENTS ────────────────────────── */}
      <ClientEngagementsSection variant="light" />

      {/* ─── 6. LATEST PUBLICATIONS & PRACTICAL GUIDES ───────────────────── */}
      <section id="insights" className="border-t border-line bg-mist/30 py-16 md:py-24 scroll-mt-24">
        <div className="container-kia">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2.5 mb-2">
                <span className="h-px w-6 bg-gold-deep" aria-hidden="true" />
                <p className="text-xs font-mono font-bold uppercase tracking-widest text-gold-deep">
                  KIA Insights &amp; Field Guides
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
                Recent Publications &amp; Statutory Guides
              </h2>
            </div>
            <Link
              href="/insights"
              className="group inline-flex items-center gap-2 text-sm font-bold text-gold-deep hover:text-ink transition-colors"
            >
              <span>Browse Full Archive</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {latestArticles.map((art) => (
              <article
                key={art.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-[#fdfcf9] hover:border-gold-deep/50 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-250"
              >
                <div>
                  <div className="relative aspect-16/10 overflow-hidden bg-mist">
                    <Image
                      src={art.heroImage}
                      alt={art.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-[11px] text-ink/60 mb-2.5 font-mono">
                      <span className="font-semibold text-gold-deep uppercase tracking-wider">
                        {art.category}
                      </span>
                      <span>
                        {art.publishedAt} &middot; {art.readingTime}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-ink group-hover:text-gold-deep transition-colors line-clamp-2 leading-snug">
                      <Link href={`/insights/${art.slug}`}>{art.title}</Link>
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-ink/75 line-clamp-3">
                      {art.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between">
                  <span className="text-xs text-ink/65 font-medium">{art.author.name}</span>
                  <Link
                    href={`/insights/${art.slug}`}
                    className="text-xs font-bold text-gold-deep hover:underline inline-flex items-center gap-1"
                  >
                    <span>Read guide</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Direct Links to ORC Series */}
          <div className="mt-8 pt-6 border-t border-line flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-mono font-bold uppercase text-ink/60 mr-2">
              Quick ORC Guides:
            </span>
            {[
              {
                label: "Sole Proprietorship (Form A)",
                href: "/insights/how-to-register-sole-proprietorship-ghana-orc-guide",
              },
              {
                label: "Private Ltd (Form 3A)",
                href: "/insights/incorporation-company-limited-by-shares-ghana-orc-guide",
              },
              {
                label: "Public Company (PLC)",
                href: "/insights/how-to-register-public-company-limited-by-shares-ghana-plc",
              },
              {
                label: "NGO / Guarantee (Form 3E)",
                href: "/insights/how-to-register-company-limited-by-guarantee-ghana-orc-guide",
              },
              {
                label: "Change of Director (Form 17)",
                href: "/insights/how-to-change-company-director-secretary-ghana-orc-form-17",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full border border-line bg-white hover:border-gold-deep text-ink/80 hover:text-ink font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 7. COMMON QUESTIONS & DIRECT HUMAN CONTACT ───────────────────── */}
      <section id="faq" className="border-t border-line bg-paper py-16 md:py-24 scroll-mt-24">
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
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="h-px w-6 bg-gold-deep" aria-hidden="true" />
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-gold-deep">
                Common Questions
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <FAQAccordion />
        </div>
      </section>

      <section id="contact-cta" className="border-t border-gold-500/20 gold-aurora-bg py-20 text-paper md:py-24">
        <div className="container-kia flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Need direct help setting up or structuring your business in Ghana?
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-white/80">
              Speak directly with Isaac Agya Koomson and our advisory desk in Ajumako &amp; Accra.
              Clear fees, honest timelines, no guesswork.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://wa.me/233241332246?text=Hello%20Isaac%20%26%20KIA%20Team%2C%20I%20would%20like%20to%20discuss%20setting%20up%20or%20structuring%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gold-400 hover:bg-gold-300 text-black font-bold text-sm transition-colors"
            >
              <span>Message on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 hover:border-gold-400 px-6 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              <span>Send Enquiry</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
