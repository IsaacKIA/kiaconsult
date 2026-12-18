import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Terms of Use | ${siteConfig.legalName}`,
  description:
    "Terms governing the use of the KIA–Start Up Consult Ltd website, statutory calculators, and published business environment research.",
  alternates: {
    canonical: `${siteConfig.url}/terms`,
  },
};

const SECTIONS = [
  {
    title: "1. Informational Purpose & Advisory Scope",
    body: [
      `All articles, statutory checklists, fee estimators, and policy research published on ${siteConfig.url} are provided for general public education and business planning.`,
      "While we verify our guides against official Ghanaian statutes — including the Companies Act, 2019 (Act 992) and the Ghana Investment Promotion Authority Act, 2026 (Act 1173) — reading this website does not by itself create a formal advisor–client relationship. Formal advisory engagements begin only upon written scope confirmation.",
    ],
  },
  {
    title: "2. Statutory Fees & Regulatory Updates",
    body: [
      "Government filing fees, exchange-rate conversions, and statutory schedules cited in our calculators and articles reflect published rates at the time of writing. Because the Office of the Registrar of Companies (ORC), GIPA, GRA, and sector regulators may revise fees or procedures, figures should always be reconfirmed before payment.",
    ],
  },
  {
    title: "3. Intellectual Property & Research Attribution",
    body: [
      `Original articles, frameworks, and tools on this website are the intellectual property of ${siteConfig.legalName} unless otherwise credited. Journalists, researchers, and institutions may quote short excerpts with clear attribution and a link back to the original publication.`,
    ],
  },
  {
    title: "4. External Links",
    body: [
      "Our publications link to official government registries, legislation portals (such as ORC, GIPA, and AfricanLII), and partner platforms for verification. KIA is not responsible for the availability or content of external websites.",
    ],
  },
  {
    title: "5. Governing Law",
    body: [
      `These Terms of Use are governed by the laws of the Republic of Ghana. For questions regarding these terms or formal engagement agreements, contact ${siteConfig.email} or call ${siteConfig.phone}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-white/10 gold-aurora-bg py-16 md:py-24 text-paper">
        <div className="container-kia max-w-4xl">
          <div className="inline-flex items-center gap-2.5 text-gold-300 text-xs font-mono font-semibold uppercase tracking-[0.16em] mb-4">
            <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
            <span>Website Terms</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Terms of Use
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-white/75 leading-relaxed">
            Clear terms governing the use of {siteConfig.legalName}&rsquo;s website, interactive
            2026 cost estimator, and published statutory research.
          </p>
          <p className="mt-4 text-xs font-mono text-gold-300/80">
            Last updated: December 2026 &middot; Republic of Ghana
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="container-kia max-w-4xl space-y-10">
          {SECTIONS.map((sec) => (
            <div
              key={sec.title}
              className="rounded-2xl border border-line bg-white p-7 sm:p-8 space-y-3"
            >
              <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
                {sec.title}
              </h2>
              {sec.body.map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-base text-ink/80 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-line text-sm">
            <Link href="/privacy" className="font-semibold text-ink hover:text-gold-deep">
              &larr; Read Privacy Policy
            </Link>
            <Link href="/contact" className="font-semibold text-gold-deep hover:underline">
              Contact KIA Advisory Desk &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
