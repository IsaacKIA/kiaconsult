"use client";

import { useState } from "react";
import { economicArchitectureLayers, buildWhatsAppLink } from "@/lib/site-config";
import { CheckCircle2, ArrowRight, ShieldCheck, Sparkles, Layers } from "lucide-react";

interface LayerMeta {
  deliverables: string[];
  anchorLabel: string;
  anchorValue: string;
  associatedPlatform: string;
}

const LAYER_DETAILS: Record<string, LayerMeta> = {
  policy: {
    deliverables: [
      "Translating Act 992 & GIPA Act 1173 rules into clear operating guides",
      "SME tax and VAT (Act 1151) compliance roadmaps",
      "Public policy analysis through The Investment Environment Test",
    ],
    anchorLabel: "Statutory & Policy Anchor",
    anchorValue: "Act 992 · Act 1173 · Act 1151",
    associatedPlatform: "Policy & Regulatory Research",
  },
  skills: {
    deliverables: [
      "Practical entrepreneurship and financial literacy clinics",
      "University and TVET graduate-to-enterprise transition support",
      "Leadership coaching for emerging youth and female founders",
    ],
    anchorLabel: "Human Capital Focus",
    anchorValue: "Skills → Income Pipeline",
    associatedPlatform: "Adwuma Enterprise Pipeline™",
  },
  enterprise: {
    deliverables: [
      "ORC business name, Ltd, PLC, and Guarantee company incorporation",
      "Board resolutions, Form 17/17A updates, and corporate secretarial filing",
      "Separating owner finances from company accounting and SOPs",
    ],
    anchorLabel: "Legal Foundation",
    anchorValue: "ORC & Good Standing",
    associatedPlatform: "Business Registration & Governance",
  },
  capital: {
    deliverables: [
      "Cash-flow modeling and historical financial statement cleanup",
      "Investor due diligence data rooms and pitch preparation",
      "Structured introductions to commercial lenders and angel partners",
    ],
    anchorLabel: "Financing Readiness",
    anchorValue: "Bankable Documentation",
    associatedPlatform: "HopeFusion Africa™",
  },
  technology: {
    deliverables: [
      "Moving SMEs from paper ledgers to digital invoicing and inventory",
      "Practical AI adoption workflows for lean teams",
      "E-commerce and mobile money payment integration",
    ],
    anchorLabel: "Operational Shift",
    anchorValue: "Manual → Auditable Systems",
    associatedPlatform: "Nkabom Business Advance™",
  },
  markets: {
    deliverables: [
      "Qualifying domestic SMEs for corporate and FDI local supply chains",
      "Export readiness and AfCFTA cross-border documentation",
      "Trade-corridor market entry advisory for West Africa",
    ],
    anchorLabel: "Commercial Reach",
    anchorValue: "Local Supply Chains & AfCFTA",
    associatedPlatform: "Market & Export Advisory",
  },
  growth: {
    deliverables: [
      "Durable local employment and formal SSNIT/PAYE compliance",
      "Climate-resilient agribusiness and clean-energy business models",
      "Enterprises structured to outlive their founders",
    ],
    anchorLabel: "End Goal",
    anchorValue: "Sustainable Enterprise Survival",
    associatedPlatform: "Asase Green Enterprise™",
  },
};

export default function EconomicArchitecture() {
  const [activeKey, setActiveKey] = useState<string>("policy");
  const layers = economicArchitectureLayers;
  const activeLayer = layers.find((l) => l.key === activeKey) || layers[0];
  const activeMeta = LAYER_DETAILS[activeKey] || LAYER_DETAILS.policy;

  return (
    <div className="w-full gold-glass-card rounded-2xl border border-gold-500/20 p-6 md:p-8 lg:p-10 shadow-2xl">
      {/* Header bar inside component */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-gold-400 font-semibold uppercase block mb-1">
            OUR 7-STAGE ADVISORY FRAMEWORK
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-semibold text-white">
            How Ideas &amp; Policy Become Operating Businesses
          </h3>
        </div>
        <div className="text-xs text-white/65 font-mono">
          Select any stage to inspect deliverables
        </div>
      </div>

      {/* Grid: 7 Layers Pipeline (Left) & Inspector (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: 7 Connected Layers (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-2 relative">
          {/* Vertical connection line */}
          <div className="absolute left-[1.65rem] top-4 bottom-4 w-0.5 bg-gradient-to-b from-gold-400 via-gold-500/40 to-gold-400/10 pointer-events-none hidden sm:block" />

          {layers.map((layer, idx) => {
            const isSelected = activeKey === layer.key;
            return (
              <button
                key={layer.key}
                onClick={() => setActiveKey(layer.key)}
                className={`relative group flex items-center gap-4 p-3.5 sm:p-4 rounded-xl text-left transition-all duration-300 w-full shimmer-on-hover ${
                  isSelected
                    ? "bg-gradient-to-r from-[#ffd700] via-[#e5a910] to-[#c9a227] text-black shadow-[0_0_24px_rgba(255,215,0,0.4)] scale-[1.02] z-10 font-bold"
                    : "bg-black/60 hover:bg-gold-500/15 text-white/90 hover:text-white border border-white/10 hover:border-gold-400/80 shadow-sm"
                }`}
              >
                {/* Node indicator */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 transition-all ${
                    isSelected
                      ? "bg-black text-gold-300 shadow-inner scale-110"
                      : "bg-white/10 text-white/80 group-hover:bg-gold-500 group-hover:text-black"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p
                      className={`text-sm truncate transition-colors ${
                        isSelected ? "text-black font-extrabold" : "text-white group-hover:text-gold-300 font-bold"
                      }`}
                    >
                      {layer.label}
                    </p>
                    {isSelected && (
                      <span className="text-[10px] uppercase font-mono tracking-wider text-black font-extrabold hidden sm:inline">
                        Active Layer →
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-xs truncate mt-0.5 transition-colors ${
                      isSelected ? "text-black/85 font-medium" : "text-white/75 group-hover:text-gold-200"
                    }`}
                  >
                    {layer.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Active Layer Inspector (7 Cols) */}
        <div className="lg:col-span-7 bg-gradient-to-br from-[#121620] via-[#0d1017] to-[#07090c] border border-gold-500/35 rounded-2xl p-6 sm:p-8 flex flex-col justify-between min-h-[460px] relative overflow-hidden shadow-2xl">
          {/* Top glowing gold accent line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent pointer-events-none" />

          {/* Subtle gold radial backdrop */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-[radial-gradient(circle,_rgba(255,215,0,0.14),_transparent_70%)] rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-6 relative z-10">
            {/* Layer Tag */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="px-3.5 py-1 rounded-full bg-gold-500/20 border border-gold-500/40 text-gold-300 text-xs font-mono font-bold shadow-[0_0_12px_rgba(255,215,0,0.2)]">
                LAYER {layers.findIndex((l) => l.key === activeKey) + 1} OF 07: {activeLayer.label.toUpperCase()}
              </span>
              <span className="text-xs text-white/80 font-mono">
                Platform: <strong className="text-gold-300 font-bold">{activeMeta.associatedPlatform}</strong>
              </span>
            </div>

            {/* Title & Subtitle */}
            <div>
              <h4 className="text-2xl sm:text-3xl font-display font-bold text-white leading-snug">
                {activeLayer.label} — <span className="text-gold-300">{activeLayer.subtitle}</span>
              </h4>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed mt-3">
                {activeLayer.description}
              </p>
            </div>

            {/* Institutional Deliverables */}
            <div className="pt-2">
              <span className="text-xs font-mono text-gold-400 uppercase tracking-wider block mb-3 font-bold">
                Operational Deliverables & Capabilities
              </span>
              <div className="space-y-2.5">
                {activeMeta.deliverables.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/95">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Anchor Summary */}
            <div className="p-4 rounded-xl bg-white/[0.04] border border-gold-500/25 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono text-white/65 uppercase tracking-widest block font-bold">
                  {activeMeta.anchorLabel}
                </span>
                <span className="text-sm sm:text-base font-bold text-gold-300 mt-0.5 block">
                  {activeMeta.anchorValue}
                </span>
              </div>
              <span className="text-xs font-mono text-white/75 px-3 py-1 rounded-full border border-white/15 bg-black/40">
                Stage {layers.findIndex((l) => l.key === activeKey) + 1} / 07
              </span>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-6 mt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
            <span className="text-xs text-white/80 font-medium">
              Need help with {activeLayer.label.toLowerCase()} for your venture?
            </span>
            <a
              href={buildWhatsAppLink(
                `Hello Isaac & KIA Team, I would like to discuss ${activeLayer.label} (${activeLayer.subtitle}) for my organization.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gold-400 hover:bg-gold-300 text-black font-bold text-xs transition-colors shrink-0"
            >
              <span>Discuss This Stage</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
