import type { Metadata } from "next";
import { Mail, MapPin, Phone, MessageSquare, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import { siteConfig, whatsappMessages } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact KIA–Start Up Consult | Talk to Our Team in Ghana",
  description:
    "Reach Isaac Agya Koomson and the KIA–Start Up Consult team in Ajumako and Accra on WhatsApp, by phone, email, or through our contact form.",
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
  openGraph: {
    title: "Contact KIA–Start Up Consult | Ajumako & Accra, Ghana",
    description:
      "Talk directly with our team about business registration, Act 1173 market entry, SME advisory, or enterprise workshops.",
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
    description: "Talk directly with our advisory team in Ghana.",
    images: [`${siteConfig.url}/images/kia-og-banner.jpg`],
  },
};

export default function ContactPage() {
  return (
    <>
      {/* ─── 1. CLEAN HEADER ──────────────────────────────────────────────── */}
      <section className="border-b border-gold-500/25 bg-ink py-16 md:py-24 text-paper">
        <div className="container-kia">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-gold-400 mb-4">
            Ajumako &amp; Accra, Ghana · Direct Contact
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-bold sm:text-5xl text-white leading-[1.1] tracking-tight">
            Let&rsquo;s talk about what you&rsquo;re building.
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80">
            Whether you&rsquo;re registering a company, sorting out SME accounts, entering Ghana as
            an investor, or planning a workshop—send us a note and a real person on our team will
            respond.
          </p>
        </div>
      </section>

      {/* ─── 2. MAIN SPLIT: REAL CHANNELS + FORM ──────────────────────────── */}
      <section className="container-kia py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Real Human Channels */}
          <div id="channels" className="lg:col-span-5 space-y-6 scroll-mt-24">
            {/* Direct WhatsApp Card */}
            <div className="rounded-2xl border border-gold-500/40 bg-mist/40 p-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-gold-deep">
                <MessageSquare className="h-4 w-4" />
                <span>Fastest Way to Reach Us</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-ink">
                Message Us on WhatsApp
              </h2>
              <p className="text-sm leading-relaxed text-ink/75">
                Most of our clients—both in Ghana and abroad—start with a quick WhatsApp message.
                You will speak directly with Isaac and our advisory team.
              </p>
              <div className="pt-1">
                <WhatsAppCTA message={whatsappMessages.general} size="md">
                  Chat on WhatsApp
                </WhatsAppCTA>
              </div>
            </div>

            {/* Office & Contact Details */}
            <div className="rounded-2xl border border-line bg-white p-6 space-y-5">
              <h3 className="font-display text-lg font-bold text-ink border-b border-line pb-3">
                Office, Phone &amp; Email
              </h3>
              <ul className="space-y-4 text-sm text-ink/80">
                <li className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-gold-deep shrink-0 mt-1" />
                  <div className="space-y-1">
                    <span className="font-semibold text-ink text-xs uppercase tracking-wide block">
                      Phone
                    </span>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                      <a
                        href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                        className="font-semibold text-ink hover:text-gold-deep transition-colors"
                      >
                        {siteConfig.phone} (Ghana)
                      </a>
                      <span className="text-ink/35">·</span>
                      <a
                        href={`tel:${siteConfig.phoneIntl.replace(/\s+/g, "")}`}
                        className="font-semibold text-ink hover:text-gold-deep transition-colors"
                      >
                        {siteConfig.phoneIntl} (UK/Intl)
                      </a>
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-gold-deep shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-ink text-xs uppercase tracking-wide block mb-0.5">
                      Email
                    </span>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-xs text-gold-deep font-semibold hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-gold-deep shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-ink text-xs uppercase tracking-wide block mb-0.5">
                      Office Address
                    </span>
                    <p className="text-xs text-ink/75 leading-relaxed">
                      {siteConfig.address} (with meetings in Accra &amp; virtually)
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-gold-deep shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-ink text-xs uppercase tracking-wide block mb-0.5">
                      Working Hours
                    </span>
                    <p className="text-xs text-ink/75 leading-relaxed">
                      Monday – Friday, 8:30 AM – 5:30 PM GMT (WhatsApp checked daily)
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* What happens next */}
            <div className="rounded-2xl border border-line bg-mist/30 p-6 space-y-2.5">
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-ink/65">
                What Happens After You Reach Out
              </p>
              <ol className="space-y-1.5 text-xs text-ink/75 leading-relaxed">
                <li>1. We read your note personally and reply within one business day.</li>
                <li>2. If you need filings or advisory, we share exact government fees and our scope upfront.</li>
                <li>3. All business ideas, documents, and financials stay strictly private.</li>
              </ol>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div id="form" className="lg:col-span-7 scroll-mt-24">
            <div className="rounded-2xl border border-line bg-white p-7 sm:p-10 shadow-xs">
              <div className="mb-6 pb-4 border-b border-line/70">
                <h2 className="font-display text-2xl font-bold text-ink leading-snug">
                  Send Us a Note
                </h2>
                <p className="text-xs sm:text-sm text-ink/65 mt-1">
                  Choose the tab that fits best so your message goes straight to the right person.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
