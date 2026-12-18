import type { Metadata } from "next";
import {
  Mail,
  MapPin,
  Phone,
  MessageSquare,
  Clock,
  ShieldCheck,
  Globe,
  Sparkles,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import { siteConfig, whatsappMessages } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact KIA–Start Up Consult | Start an Institutional Engagement",
  description:
    "Start an engagement with KIA–Start Up Consult. Reach out via WhatsApp or submit a structured project enquiry. Advisory services across 24 African nations.",
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
  openGraph: {
    title: "Contact KIA–Start Up Consult | Institutional Advisory",
    description:
      "Start an engagement with KIA–Start Up Consult. Reach out via WhatsApp or submit a structured project enquiry across 24 African nations.",
    url: `${siteConfig.url}/contact`,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/images/kia-og-banner.jpg`,
        width: 1200,
        height: 630,
        alt: "Contact KIA–Start Up Consult",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact KIA–Start Up Consult",
    description: "Start an institutional engagement with KIA–Start Up Consult.",
    images: [`${siteConfig.url}/images/kia-og-banner.jpg`],
  },
};

const channels = [
  {
    icon: MessageSquare,
    title: "WhatsApp (Primary)",
    detail: "Real-time response from our advisory team",
    highlight: true,
  },
  {
    icon: Mail,
    title: "Official Email",
    detail: siteConfig.email,
    link: `mailto:${siteConfig.email}`,
    highlight: false,
  },
  {
    icon: Phone,
    title: "Telephone",
    detail: `${siteConfig.phone} · ${siteConfig.phoneIntl}`,
    highlight: false,
  },
  {
    icon: MapPin,
    title: "Headquarters",
    detail: siteConfig.address,
    highlight: false,
  },
  {
    icon: Clock,
    title: "Advisory Hours",
    detail: "Mon–Fri 08:30–17:30 GMT · WhatsApp: Daily",
    highlight: false,
  },
  {
    icon: Globe,
    title: "Advisory Reach",
    detail: "Ajumako & Accra, Ghana · West Africa & Diaspora",
    highlight: false,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* ─── 1. CLEAN EDITORIAL HEADER ─────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gold-500/25 bg-ink py-20 md:py-28 text-paper">
        <div className="container-kia relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/8 border border-gold-500/35 text-gold-300 text-xs font-mono font-semibold mb-6 animate-fade-up">
            <Sparkles className="w-3.5 h-3.5" />
            CONTACT OUR ADVISORY TEAM
          </div>
          <h1 className="animate-fade-up delay-100 max-w-4xl font-display text-4xl font-bold sm:text-5xl md:text-[3.8rem] text-white leading-[1.08] tracking-tight">
            What Would You Like to{" "}
            <span className="text-gold-300">Work On Together?</span>
          </h1>
          <p className="animate-fade-up delay-200 mt-6 max-w-2xl text-base sm:text-xl leading-relaxed text-white/85">
            Tell us where your business stands and what you need to sort out next—whether SME
            structuring, financial cleanup, Act 992 registration, Act 1173 foreign entry, or an
            institutional workshop.
          </p>
        </div>
      </section>

      {/* ─── 2. MAIN SPLIT: CHANNELS + FORM ──────────────────────────────── */}
      <section className="container-kia py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">

          {/* Left Column: Channel Cards */}
          <div id="channels" className="lg:col-span-5 space-y-5 scroll-mt-28">
            {/* WhatsApp Primary CTA — standout card */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-gold-500/50 bg-gradient-to-br from-gold-500/18 via-gold-500/8 to-white p-7 shadow-[0_0_40px_rgba(255,215,0,0.18)] shimmer-on-hover">
              <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300" />
              <div className="flex items-center gap-2.5 text-gold-deep mb-4">
                <div className="w-8 h-8 rounded-xl bg-gold/15 border border-gold/25 flex items-center justify-center">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider">
                  Primary Real-Time Channel
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold text-ink mb-2">
                WhatsApp is Our Fastest Line
              </h2>
              <p className="text-sm leading-relaxed text-ink/80 font-normal mb-5">
                Our partners and advisors prioritize real-time conversations. Reach out directly
                to discuss your business or institutional project.
              </p>
              <WhatsAppCTA message={whatsappMessages.general} size="md">
                Chat on WhatsApp Now
              </WhatsAppCTA>
            </div>

            {/* Contact Details Grid */}
            <div className="rounded-2xl border border-gold-500/25 bg-white p-6 shadow-md space-y-4">
              <h3 className="font-display text-lg font-bold text-ink border-b border-line pb-3">
                Headquarters & Communications
              </h3>
              <ul className="space-y-4 text-sm text-ink/80">
                {channels.slice(1).map((ch) => {
                  const Icon = ch.icon;
                  return (
                    <li key={ch.title} className="flex items-start gap-3.5 group">
                      <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0 group-hover:bg-gold/20 group-hover:border-gold/40 transition-all duration-200">
                        <Icon className="h-4 w-4 text-gold-deep" />
                      </div>
                      <div>
                        <span className="font-bold text-ink text-xs uppercase tracking-wide block mb-0.5">
                          {ch.title}
                        </span>
                        {ch.link ? (
                          <a href={ch.link} className="text-xs text-gold-deep font-bold hover:underline">
                            {ch.detail}
                          </a>
                        ) : (
                          <p className="text-xs text-ink/75 font-medium leading-relaxed">{ch.detail}</p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Confidentiality badge */}
            <div className="flex items-start gap-3.5 rounded-2xl border border-gold-500/30 bg-gold-500/[0.07] p-5">
              <ShieldCheck className="h-5 w-5 text-gold-deep shrink-0 mt-0.5" />
              <p className="text-xs text-ink/82 font-medium leading-relaxed">
                All project submissions and founder discussions are treated under strict
                commercial confidentiality.
              </p>
            </div>
          </div>

          {/* Right Column: Structured Form */}
          <div id="form" className="lg:col-span-7 scroll-mt-28">
            <div className="relative rounded-2xl border border-gold-500/30 bg-white p-8 sm:p-10 shadow-[0_8px_48px_rgba(0,0,0,0.08),_0_0_24px_rgba(201,162,39,0.08)] overflow-hidden shimmer-on-hover">
              {/* Gold top accent bar */}
              <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300" />

              <div className="mb-7">
                <div className="section-badge section-badge-gold mb-3">
                  STRUCTURED REQUEST
                </div>
                <h2 className="font-display text-2xl font-bold text-ink leading-snug">
                  Select Your Inquiry Type
                </h2>
                <div className="section-divider-gold mt-4" />
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
