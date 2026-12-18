import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig, buildWhatsAppLink } from "@/lib/site-config";
import StickySectionNav, { type NavSectionItem } from "@/components/StickySectionNav";
import EventsClientView from "@/components/EventsClientView";
import { Calendar, Award, Building, Sparkles, GraduationCap, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Executive Masterclasses, Summits & Trainings | KIA–Start Up Consult Ltd",
  description:
    "Explore upcoming executive masterclasses, SME formalization bootcamps, corporate capacity-building tracks, and photographic recaps of continental summits convened by CEO Isaac Agya Koomson and KIA–Start Up Consult.",
  alternates: {
    canonical: `${siteConfig.url}/events`,
  },
  openGraph: {
    title: "Executive Masterclasses, Summits & Trainings | KIA–Start Up Consult Ltd",
    description:
      "Transforming potential into prosperity through executive masterclasses, AfCFTA export training, institutional bootcamps, and continental summit delegations.",
    url: `${siteConfig.url}/events`,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/images/3i-africa-summit-executive-delegation.jpg`,
        width: 1200,
        height: 630,
        alt: "KIA Events, Executive Masterclasses and Continental Summits",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Executive Masterclasses, Summits & Trainings | KIA–Start Up Consult Ltd",
    description:
      "Executive masterclasses, AfCFTA export training, institutional bootcamps, and continental summit delegations.",
    images: [`${siteConfig.url}/images/3i-africa-summit-executive-delegation.jpg`],
  },
};

const STATS = [
  { label: "Training & Advisory Tracks", value: "4" },
  { label: "Documented Summits & Forums", value: "6" },
  { label: "Key Locations", value: "Accra & Ajumako" },
  { label: "Delivery Formats", value: "In-Person & Virtual" },
];

const EVENTS_NAV_SECTIONS: NavSectionItem[] = [
  { id: "overview", label: "Executive Overview", shortLabel: "Overview" },
  { id: "upcoming", label: "Upcoming Cohorts", shortLabel: "Cohorts" },
  { id: "corporate", label: "In-House Tracks", shortLabel: "In-House" },
  { id: "summits", label: "Summit Recaps", shortLabel: "Summits" },
];

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-[#070809] text-white">
      {/* Sticky Quick Navigator */}
      <StickySectionNav title="Events &amp; Trainings" sections={EVENTS_NAV_SECTIONS} />

      {/* Hero Section */}
      <section
        id="overview"
        className="relative pt-20 pb-20 overflow-hidden border-b border-white/10 gold-aurora-bg scroll-mt-28"
      >
        <div className="container-kia relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2.5 text-gold-300 text-xs font-mono font-semibold uppercase tracking-[0.16em] mb-6 animate-fade-up">
              <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
              <span>Workshops, Masterclasses &amp; Forums</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.8rem] font-display font-bold text-white tracking-tight leading-[1.08] animate-fade-up delay-100">
              Practical Training,{" "}
              <span className="text-gold-300 block sm:inline">Summits &amp; Clinics.</span>
            </h1>

            <p className="mt-6 text-base sm:text-xl text-white/85 leading-relaxed max-w-3xl font-normal animate-fade-up delay-200">
              KIA–Start Up Consult delivers hands-on SME formalization clinics, founder training
              tracks, and policy roundtables across Ghana. Browse upcoming sessions, request a
              custom workshop for your organization, or explore past summit highlights.
            </p>

            {/* Grounded highlights strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/15 animate-fade-up delay-400">
              {STATS.map((s, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-xl border border-white/12 bg-white/[0.04]"
                >
                  <div className="text-xl sm:text-2xl font-display font-bold text-gold-300">
                    {s.value}
                  </div>
                  <div className="text-xs font-semibold text-white/80 mt-1.5 leading-tight">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Catalog & In-House Blueprint */}
      <section className="py-16 sm:py-24 bg-[#070809]">
        <div className="container-kia">
          <EventsClientView />
        </div>
      </section>

      {/* Institutional Booking Consultation */}
      <section className="py-20 border-t border-gold-500/20 bg-black/80">
        <div className="container-kia">
          <div className="rounded-3xl gold-glass-card border border-gold-500/40 p-8 sm:p-14 text-center max-w-4xl mx-auto space-y-6 shadow-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-300 font-extrabold">
              BESPOKE INSTITUTIONAL ENGAGEMENTS
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-white leading-tight">
              Need a Custom Training Program for Your Organization or Cohort?
            </h2>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto leading-relaxed">
              We partner with commercial financial institutions, TVET secretariats, donor-funded facilities,
              and trade associations to design and deliver accredited, outcome-audited enterprise development curricula.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <a
                href={buildWhatsAppLink(
                  "Hello KIA Team, I would like to schedule a consultation to discuss bespoke institutional training for our organization."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#ffe570] via-[#ffd700] to-[#c9a227] text-black font-extrabold text-sm hover:scale-105 transition-all shadow-[0_0_25px_rgba(255,215,0,0.45)]"
              >
                Schedule Consultation via WhatsApp
              </a>
              <Link
                href="/contact"
                className="px-8 py-4 rounded-xl bg-black/60 hover:bg-gold-500/20 text-gold-300 hover:text-white border-2 border-gold-500/40 font-bold text-sm transition-all"
              >
                Submit Formal Request
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
