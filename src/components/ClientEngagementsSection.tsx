import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/site-config";

interface ClientMandate {
  id: string;
  tag: string;
  sector: string;
  title: string;
  situation: string;
  action: string;
  outcome: string;
  relatedHref: string;
  relatedLabel: string;
}

const CLIENT_MANDATES: ClientMandate[] = [
  {
    id: "sme-bankability",
    tag: "SME Growth & Bankability",
    sector: "Agribusiness & Trading · Central Region & Accra",
    title: "Separating Personal & Company Accounts to Unlock Commercial Banking",
    situation:
      "An active Ghanaian trading and agro-processing business had operated informally for four years. Mixed personal-business cash flows and overdue statutory filings blocked bank credit and corporate supply contracts.",
    action:
      "KIA converted the enterprise into a Private Company Limited by Shares (Form 3A), brought ORC and GRA tax records up to date, installed clean monthly bookkeeping separation, and prepared a 3-year cash-flow pack.",
    outcome:
      "Clean corporate bank account established, full tax clearance achieved, and institutional buyer onboarding completed without audit blockers.",
    relatedHref: "/services/sme-growth",
    relatedLabel: "SME Growth Advisory",
  },
  {
    id: "foreign-entry",
    tag: "Market Entry · Act 992 & Act 1173",
    sector: "Technology & Professional Services · Foreign-Owned",
    title: "Sequencing ORC Incorporation & GIPA Registration Without Costly Missteps",
    situation:
      "International founders expanding a B2B software and advisory firm into Accra received conflicting advice on minimum foreign equity thresholds, trading vs. service classification, and expatriate quotas.",
    action:
      "We mapped the exact legal sequence under Act 992 and GIPA Act 1173, handled ORC Form 3A incorporation with an ICAG-licensed auditor consent letter, completed GIPA registration, and scoped GRA + local permit requirements.",
    outcome:
      "Compliant Ghanaian subsidiary established on schedule, avoiding unnecessary trading-capital assumptions and giving leadership a clear annual compliance calendar.",
    relatedHref: "/insights/ghana-open-for-business-ready-for-investors-gipa-act-1173",
    relatedLabel: "Read Act 1173 Analysis",
  },
  {
    id: "institutional-governance",
    tag: "Governance & Non-Profit Structuring",
    sector: "Foundation & Community Development · Ghana",
    title: "Structuring a Donor-Ready Company Limited by Guarantee (Form 3E)",
    situation:
      "A community-focused foundation needed a credible legal vehicle to receive institutional grants and partner with international NGOs, but lacked a formal constitution, beneficial ownership profiles, and board controls.",
    action:
      "KIA drafted the registered constitution, coordinated statutory declarations for directors and company secretary, secured ICAG auditor consent, and completed Form 3E incorporation with full Beneficial Ownership filing.",
    outcome:
      "Issued Certificate of Incorporation, CTC of Constitution, and BO Profiles — positioning the board for transparent donor due diligence.",
    relatedHref: "/insights/how-to-register-company-limited-by-guarantee-ghana-orc-guide",
    relatedLabel: "Read Form 3E Guide",
  },
];

export default function ClientEngagementsSection({
  variant = "light",
}: {
  variant?: "light" | "mist";
}) {
  const bgClass = variant === "mist" ? "bg-mist/40" : "bg-paper";

  return (
    <section
      id="engagements"
      className={`border-b border-line ${bgClass} py-16 md:py-24 scroll-mt-24`}
    >
      <div className="container-kia">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="h-px w-6 bg-gold-deep" aria-hidden="true" />
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-gold-deep">
                Representative Advisory Work
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
              How Our Work Looks in Practice
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink/75 leading-relaxed">
              Every client mandate is confidential. Below are three representative anonymized
              engagements showing how we move founders and institutions from bottlenecks to
              working systems.
            </p>
          </div>
          <a
            href={buildWhatsAppLink(
              "Hello KIA Team, I saw your representative client engagements and would like to discuss a similar advisory mandate."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ink/20 bg-white hover:border-ink text-xs font-bold text-ink transition-colors shrink-0"
          >
            <span>Discuss a Similar Mandate</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {CLIENT_MANDATES.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-line bg-[#fdfcf9] p-7 hover:border-gold-deep/50 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-250"
            >
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-wider text-gold-deep">
                    {item.tag}
                  </span>
                  <p className="text-xs text-ink/55 font-medium">{item.sector}</p>
                </div>

                <h3 className="font-display text-xl font-bold text-ink leading-snug">
                  {item.title}
                </h3>

                <div className="space-y-3 pt-1 text-xs sm:text-sm leading-relaxed">
                  <div>
                    <span className="font-semibold text-ink">Situation: </span>
                    <span className="text-ink/75">{item.situation}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-ink">What KIA Did: </span>
                    <span className="text-ink/75">{item.action}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-line/70 space-y-3">
                <div className="flex items-start gap-2 text-xs text-ink/85 bg-mist/70 rounded-xl p-3.5 border border-line/60">
                  <CheckCircle2 className="w-4 h-4 text-gold-deep shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-ink">Outcome:</strong> {item.outcome}
                  </span>
                </div>
                <Link
                  href={item.relatedHref}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-deep hover:text-ink transition-colors"
                >
                  <span>{item.relatedLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
