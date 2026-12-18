"use client";

import { useState } from "react";
import Link from "next/link";
import { buildWhatsAppLink } from "@/lib/site-config";
import {
  Calculator,
  FileCheck2,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Scale,
} from "lucide-react";

type ProfileId =
  | "ghanaian"
  | "diaspora"
  | "foreign-nontrading"
  | "foreign-trading"
  | "nonprofit";

type EntityId = "sole-prop" | "private-ltd" | "public-plc" | "guarantee";

interface ProfileOption {
  id: ProfileId;
  label: string;
  shortDesc: string;
  allowedEntities: EntityId[];
  defaultEntity: EntityId;
}

const PROFILES: ProfileOption[] = [
  {
    id: "ghanaian",
    label: "Ghanaian Citizen / Local Founder",
    shortDesc: "100% Ghanaian-owned venture or sole proprietorship",
    allowedEntities: ["sole-prop", "private-ltd", "public-plc"],
    defaultEntity: "private-ltd",
  },
  {
    id: "diaspora",
    label: "Ghanaian Diaspora Founder",
    shortDesc: "Dual citizen or Ghanaian national abroad",
    allowedEntities: ["private-ltd", "public-plc"],
    defaultEntity: "private-ltd",
  },
  {
    id: "foreign-nontrading",
    label: "Foreign Investor — Non-Trading",
    shortDesc: "Tech, consulting, manufacturing, agribusiness, or services",
    allowedEntities: ["private-ltd", "public-plc"],
    defaultEntity: "private-ltd",
  },
  {
    id: "foreign-trading",
    label: "Foreign Investor — Trading",
    shortDesc: "Importing, wholesale, or buying & reselling goods",
    allowedEntities: ["private-ltd", "public-plc"],
    defaultEntity: "private-ltd",
  },
  {
    id: "nonprofit",
    label: "NGO, Church, Foundation or Association",
    shortDesc: "Non-profit entity without share distribution",
    allowedEntities: ["guarantee"],
    defaultEntity: "guarantee",
  },
];

interface EntityInfo {
  id: EntityId;
  name: string;
  form: string;
  baseFee: number;
  vipFee: number;
  hasCapitalDuty: boolean;
  annualFee: number;
  annualLabel: string;
  guideSlug: string;
  guideLabel: string;
}

const ENTITIES: Record<EntityId, EntityInfo> = {
  "sole-prop": {
    id: "sole-prop",
    name: "Business Name (Sole Proprietorship)",
    form: "Form A · Act 151",
    baseFee: 130,
    vipFee: 650,
    hasCapitalDuty: false,
    annualFee: 70,
    annualLabel: "GH₵70 annual renewal (via *222# or ORC)",
    guideSlug: "/insights/how-to-register-sole-proprietorship-ghana-orc-guide",
    guideLabel: "Read Sole Proprietorship Guide (Form A)",
  },
  "private-ltd": {
    id: "private-ltd",
    name: "Private Company Limited by Shares (Ltd)",
    form: "Form 3A · Act 992",
    baseFee: 585,
    vipFee: 1300,
    hasCapitalDuty: true,
    annualFee: 175,
    annualLabel: "GH₵175 Annual Returns + ICAG Audit (due within 18 months)",
    guideSlug: "/insights/incorporation-company-limited-by-shares-ghana-orc-guide",
    guideLabel: "Read Private Ltd Incorporation Guide (Form 3A)",
  },
  "public-plc": {
    id: "public-plc",
    name: "Public Company Limited by Shares (PLC)",
    form: "Form 3C · Act 992",
    baseFee: 585,
    vipFee: 1885,
    hasCapitalDuty: true,
    annualFee: 175,
    annualLabel: "GH₵175 Annual Returns + ICAG Audit (6-year auditor rotation)",
    guideSlug: "/insights/how-to-register-public-company-limited-by-shares-ghana-plc",
    guideLabel: "Read Public Company (PLC) Guide (Form 3C)",
  },
  guarantee: {
    id: "guarantee",
    name: "Company Limited by Guarantee",
    form: "Form 3E · Act 992",
    baseFee: 490,
    vipFee: 1790,
    hasCapitalDuty: false,
    annualFee: 175,
    annualLabel: "GH₵175 Annual Returns + ICAG Audit (non-profit)",
    guideSlug: "/insights/how-to-register-company-limited-by-guarantee-ghana-orc-guide",
    guideLabel: "Read Company Limited by Guarantee Guide (Form 3E)",
  },
};

const CAPITAL_PRESETS = [5000, 20000, 50000, 100000, 500000];

export default function CapitalSimulator() {
  const [profileId, setProfileId] = useState<ProfileId>("ghanaian");
  const [entityId, setEntityId] = useState<EntityId>("private-ltd");
  const [statedCapital, setStatedCapital] = useState<number>(20000);
  const [useVip, setUseVip] = useState<boolean>(false);
  const [ownershipSplit, setOwnershipSplit] = useState<"wholly" | "jv">("wholly");

  const activeProfile = PROFILES.find((p) => p.id === profileId) || PROFILES[0];
  const currentEntity = ENTITIES[entityId];

  const handleProfileChange = (nextId: ProfileId) => {
    setProfileId(nextId);
    const nextProfile = PROFILES.find((p) => p.id === nextId);
    if (nextProfile && !nextProfile.allowedEntities.includes(entityId)) {
      setEntityId(nextProfile.defaultEntity);
    }
  };

  const capitalDuty = currentEntity.hasCapitalDuty ? Math.round(statedCapital * 0.01) : 0;
  const vipCharge = useVip ? currentEntity.vipFee : 0;
  const totalOrcStatFee = currentEntity.baseFee + capitalDuty + vipCharge;

  const isForeign =
    profileId === "foreign-nontrading" || profileId === "foreign-trading";

  const gipaInitialUsd =
    profileId === "foreign-trading"
      ? 7000
      : profileId === "foreign-nontrading"
      ? ownershipSplit === "jv"
        ? 3500
        : 5250
      : 0;

  const gipaRenewalUsd =
    profileId === "foreign-trading"
      ? 2100
      : profileId === "foreign-nontrading"
      ? ownershipSplit === "jv"
        ? 700
        : 1400
      : 0;

  const waMessage = `Hello KIA–Start Up Consult, I used your 2026 Ghana Setup & Compliance Estimator:
- Founder Profile: ${activeProfile.label}
- Legal Structure: ${currentEntity.name} (${currentEntity.form})
${currentEntity.hasCapitalDuty ? `- Declared Stated Capital: GH₵${statedCapital.toLocaleString()}\n- 1% Capital Duty: GH₵${capitalDuty.toLocaleString()}` : ""}
- Processing Tier: ${useVip ? "ORC VIP / Prestige Fast-Track" : "Standard ORC Processing"}
- Estimated Statutory ORC Fees: GH₵${totalOrcStatFee.toLocaleString()}
${isForeign ? `- GIPA Act 1173 Category: ${profileId === "foreign-trading" ? "Foreign Trading (US$500k cash equity + 75% Ghanaian staff)" : ownershipSplit === "jv" ? "Joint Venture" : "Wholly Foreign-Owned"}` : ""}

Please review my structure and advise on exact documentation and next steps.`;

  return (
    <div className="w-full rounded-2xl border border-line bg-white shadow-lg overflow-hidden">
      {/* Header Strip */}
      <div className="bg-ink text-white px-6 py-6 sm:px-8 sm:py-7 border-b border-gold-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-gold-400">
            <Calculator className="w-3.5 h-3.5" />
            <span>2026 Statutory Fee &amp; Compliance Estimator</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
            Plan Your Ghana Registration &amp; Act 1173 Entry Budget
          </h3>
          <p className="text-xs sm:text-sm text-white/75 max-w-2xl">
            Grounded in published 2026 ORC schedules, Companies Act 2019 (Act 992), and Ghana
            Investment Promotion Authority Act 2026 (Act 1173).
          </p>
        </div>
        <Link
          href="/insights/true-cost-establishing-foreign-owned-company-ghana-2026"
          className="inline-flex items-center gap-2 text-xs font-semibold text-gold-300 hover:text-white border border-gold-500/40 rounded-full px-4 py-2 transition-colors shrink-0"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Full Cost Breakdown</span>
        </Link>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="grid lg:grid-cols-12">
        {/* Left Controls */}
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-7 border-b lg:border-b-0 lg:border-r border-line bg-paper">
          {/* 1. Founder Profile */}
          <div className="space-y-3">
            <label className="text-xs font-mono font-bold uppercase tracking-wider text-ink/70 block">
              1. Who Is Establishing the Enterprise?
            </label>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {PROFILES.map((p) => {
                const selected = p.id === profileId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleProfileChange(p.id)}
                    className={`text-left p-3.5 rounded-xl border transition-all ${
                      selected
                        ? "border-gold-deep bg-gold-500/[0.08] ring-1 ring-gold-deep/40"
                        : "border-line bg-white hover:border-ink/30"
                    }`}
                  >
                    <p className="text-xs sm:text-sm font-bold text-ink leading-snug">
                      {p.label}
                    </p>
                    <p className="text-[11px] text-ink/65 mt-1 leading-snug">{p.shortDesc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Legal Structure */}
          <div className="space-y-3">
            <label className="text-xs font-mono font-bold uppercase tracking-wider text-ink/70 block">
              2. Legal Entity Structure (ORC)
            </label>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {activeProfile.allowedEntities.map((id) => {
                const ent = ENTITIES[id];
                const selected = id === entityId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setEntityId(id)}
                    className={`text-left p-3.5 rounded-xl border transition-all ${
                      selected
                        ? "border-ink bg-ink text-white shadow-sm"
                        : "border-line bg-white text-ink hover:border-ink/30"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-mono font-bold uppercase ${
                          selected ? "text-gold-400" : "text-gold-deep"
                        }`}
                      >
                        {ent.form}
                      </span>
                      <span
                        className={`text-xs font-mono font-bold ${
                          selected ? "text-white" : "text-ink/70"
                        }`}
                      >
                        GH₵{ent.baseFee}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold mt-1 leading-snug">
                      {ent.name}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Foreign Ownership Split (only for foreign-nontrading) */}
          {profileId === "foreign-nontrading" && (
            <div className="space-y-2.5">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-ink/70 block">
                3. Ownership Arrangement (GIPA Tier)
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setOwnershipSplit("wholly")}
                  className={`p-3 rounded-xl border text-left text-xs transition-all ${
                    ownershipSplit === "wholly"
                      ? "border-gold-deep bg-gold-500/[0.08] font-bold text-ink"
                      : "border-line bg-white text-ink/75"
                  }`}
                >
                  Wholly Foreign-Owned (US$5,250 GIPA fee)
                </button>
                <button
                  type="button"
                  onClick={() => setOwnershipSplit("jv")}
                  className={`p-3 rounded-xl border text-left text-xs transition-all ${
                    ownershipSplit === "jv"
                      ? "border-gold-deep bg-gold-500/[0.08] font-bold text-ink"
                      : "border-line bg-white text-ink/75"
                  }`}
                >
                  Joint Venture w/ Ghanaian Partner (US$3,500 fee)
                </button>
              </div>
            </div>
          )}

          {/* 4. Stated Capital (only for companies with shares) */}
          {currentEntity.hasCapitalDuty && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-ink/70">
                  Declared Stated Capital (Triggers 1% Capital Duty)
                </label>
                <span className="font-mono text-sm font-bold text-ink">
                  GH₵{statedCapital.toLocaleString()}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {CAPITAL_PRESETS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setStatedCapital(amt)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-mono font-semibold border transition-all ${
                      statedCapital === amt
                        ? "bg-ink text-gold-400 border-ink"
                        : "bg-mist/60 text-ink/80 border-line hover:border-ink/40"
                    }`}
                  >
                    GH₵{amt.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 5. Standard vs VIP Processing */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-line/70">
            <div>
              <p className="text-xs font-bold text-ink">ORC VIP / Prestige Fast-Track (Optional)</p>
              <p className="text-[11px] text-ink/60">
                Expedited examination &amp; issuance (+GH₵{currentEntity.vipFee.toLocaleString()})
              </p>
            </div>
            <button
              type="button"
              onClick={() => setUseVip((v) => !v)}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                useVip
                  ? "bg-gold-500 text-black border-gold-600"
                  : "bg-mist text-ink/75 border-line hover:border-ink/30"
              }`}
            >
              {useVip ? "VIP Selected ✓" : "Standard Speed"}
            </button>
          </div>
        </div>

        {/* Right Live Output Panel */}
        <div className="lg:col-span-5 p-6 sm:p-8 bg-mist/40 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            {/* Statutory ORC Totals */}
            <div className="rounded-xl border border-line bg-white p-5 space-y-3 shadow-xs">
              <div className="flex items-center justify-between border-b border-line/70 pb-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-ink/65">
                  Statutory ORC Charges
                </span>
                <span className="text-xl font-mono font-extrabold text-ink">
                  GH₵{totalOrcStatFee.toLocaleString()}
                </span>
              </div>
              <div className="space-y-2 text-xs text-ink/80">
                <div className="flex justify-between">
                  <span>Base ORC Registration ({currentEntity.form})</span>
                  <span className="font-mono font-semibold">
                    GH₵{currentEntity.baseFee.toLocaleString()}
                  </span>
                </div>
                {currentEntity.hasCapitalDuty && (
                  <div className="flex justify-between">
                    <span>1% Capital Duty (on GH₵{statedCapital.toLocaleString()})</span>
                    <span className="font-mono font-semibold">
                      GH₵{capitalDuty.toLocaleString()}
                    </span>
                  </div>
                )}
                {useVip && (
                  <div className="flex justify-between text-gold-deep font-semibold">
                    <span>Optional ORC VIP / Prestige Fee</span>
                    <span className="font-mono">+GH₵{vipCharge.toLocaleString()}</span>
                  </div>
                )}
              </div>
              <p className="text-[11px] text-ink/55 pt-1 border-t border-line/60">
                Note: Declared stated capital is working equity invested in your company—not a
                government fee.
              </p>
            </div>

            {/* GIPA Act 1173 & Sector Rules */}
            <div className="rounded-xl border border-line bg-white p-5 space-y-3 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-gold-deep">
                <Scale className="w-3.5 h-3.5" />
                <span>Act 1173 &amp; Compliance Position</span>
              </div>

              {profileId === "foreign-nontrading" && (
                <div className="space-y-2 text-xs text-ink/85 leading-relaxed">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>No Blanket Capital Floor:</strong> Act 1173 removed the repealed Act
                      865 US$200k / US$500k minimum capital walls for non-trading sectors.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-gold-deep shrink-0 mt-0.5" />
                    <span>
                      <strong>GIPA Registration (Section 34):</strong> US${gipaInitialUsd.toLocaleString()}{" "}
                      cedi equivalent upfront + US${gipaRenewalUsd.toLocaleString()} annual renewal.
                    </span>
                  </div>
                </div>
              )}

              {profileId === "foreign-trading" && (
                <div className="space-y-2 text-xs text-ink/85 leading-relaxed">
                  <div className="flex items-start gap-2">
                    <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Section 31 Trading Mandate:</strong> Minimum{" "}
                      <strong>US$500,000 cash equity</strong> + at least{" "}
                      <strong>75% skilled Ghanaian staff</strong>.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-gold-deep shrink-0 mt-0.5" />
                    <span>
                      <strong>GIPA Fee:</strong> US$7,000 cedi equivalent upfront + US$2,100 annual
                      renewal.
                    </span>
                  </div>
                </div>
              )}

              {(profileId === "ghanaian" || profileId === "diaspora") && (
                <div className="space-y-2 text-xs text-ink/85 leading-relaxed">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Domestic Investor Classification:</strong> Exempt from foreign equity
                      minimums and compulsory GIPA foreign-investment fees.
                    </span>
                  </div>
                </div>
              )}

              {profileId === "nonprofit" && (
                <div className="space-y-2 text-xs text-ink/85 leading-relaxed">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>No Share Capital:</strong> Surplus must reinvest into objects; requires
                      ICAG auditor + Department of Social Welfare (for NGOs) &amp; GRA exemption ruling.
                    </span>
                  </div>
                </div>
              )}

              {isForeign && (
                <p className="text-[11px] text-ink/65 pt-2 border-t border-line/60">
                  <strong>Section 32 Check:</strong> Petty trading, salons, &lt;25-car taxis,
                  basic stationery, retail pharmacy, and sachet water remain reserved exclusively for
                  Ghanaians.
                </p>
              )}

              <div className="text-[11px] text-ink/70 pt-2 border-t border-line/60">
                <strong>Recurring Compliance:</strong> {currentEntity.annualLabel}.
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2.5 pt-2">
            <a
              href={buildWhatsAppLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-ink hover:bg-gold-deep text-white hover:text-black font-bold text-xs sm:text-sm transition-colors shadow-sm"
            >
              <span>Send This Estimate to KIA Advisory on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href={currentEntity.guideSlug}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-line bg-white hover:border-gold-deep text-xs font-semibold text-ink transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-gold-deep" />
              <span>{currentEntity.guideLabel}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
