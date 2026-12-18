import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.legalName}`,
  description:
    "How KIA–Start Up Consult Ltd collects, uses, and protects personal and corporate information submitted through our website, advisory forms, and WhatsApp channels.",
  alternates: {
    canonical: `${siteConfig.url}/privacy`,
  },
};

const SECTIONS = [
  {
    title: "1. Who We Are",
    body: [
      `This Privacy Policy explains how ${siteConfig.legalName} ("KIA", "we", "our") handles personal and business information collected through ${siteConfig.url}, our online enquiry forms, and direct WhatsApp or email correspondence.`,
      `We operate in Ghana in accordance with the Data Protection Act, 2012 (Act 843) and apply strict confidentiality to all client, founder, and investor records.`,
    ],
  },
  {
    title: "2. Information You Share With Us",
    body: [
      "When you submit a contact enquiry, request an ORC registration checklist, or message our advisory desk, we collect only the details you voluntarily provide — such as your name, email address, phone or WhatsApp number, organization name, and a summary of your enquiry.",
      "If you later engage KIA for statutory filings (such as ORC incorporation, GIPA registration, or GRA tax setup), any additional identification or corporate documents are collected separately under a formal client engagement.",
    ],
  },
  {
    title: "3. How We Use Your Information",
    body: [
      "We use the information you provide solely to respond to your enquiry, prepare accurate fee and regulatory guidance, coordinate consultations, and deliver agreed advisory services.",
      "We do not sell, rent, or trade your personal data to third parties or marketing brokers.",
    ],
  },
  {
    title: "4. Storage, Security & Retention",
    body: [
      "Enquiry submissions and client files are restricted to authorized KIA advisors working directly on your request. We retain correspondence only for as long as necessary to answer your enquiry, fulfill statutory record-keeping duties, or support an active engagement.",
    ],
  },
  {
    title: "5. Your Rights & Contact",
    body: [
      "Under Ghana's Data Protection Act, 2012 (Act 843), you may request access to, correction of, or deletion of personal information we hold about you at any time.",
      `To exercise these rights or ask any privacy question, email ${siteConfig.email} or call ${siteConfig.phone}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="border-b border-white/10 gold-aurora-bg py-16 md:py-24 text-paper">
        <div className="container-kia max-w-4xl">
          <div className="inline-flex items-center gap-2.5 text-gold-300 text-xs font-mono font-semibold uppercase tracking-[0.16em] mb-4">
            <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
            <span>Legal &amp; Confidentiality</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-white/75 leading-relaxed">
            Plain-English overview of how {siteConfig.legalName} collects, protects, and uses
            information submitted through our website and advisory channels.
          </p>
          <p className="mt-4 text-xs font-mono text-gold-300/80">
            Last updated: December 2026 &middot; {siteConfig.address}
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
            <p className="text-ink/70">
              Questions about client confidentiality?{" "}
              <Link href="/contact" className="font-semibold text-gold-deep hover:underline">
                Contact our advisory desk &rarr;
              </Link>
            </p>
            <Link href="/terms" className="font-semibold text-ink hover:text-gold-deep">
              Read Terms of Use &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
