"use client";

import { Printer } from "lucide-react";

export default function PrintArticleButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print:hidden inline-flex items-center gap-1.5 rounded-full border border-line bg-white hover:border-ink px-3.5 py-2 text-xs font-semibold text-ink/80 hover:text-ink transition-colors cursor-pointer"
      title="Print or save this guide as a clean PDF"
    >
      <Printer className="h-3.5 w-3.5 text-gold-deep" />
      <span>Save PDF</span>
    </button>
  );
}
