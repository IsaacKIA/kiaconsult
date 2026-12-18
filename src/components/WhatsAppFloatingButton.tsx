"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink, whatsappMessages } from "@/lib/site-config";
import WhatsAppChatbot from "./WhatsAppChatbot";

export default function WhatsAppFloatingButton() {
  const [chatbotOpen, setChatbotOpen] = useState(false);

  return (
    <>
      <aside
        aria-label="Direct Contact"
        className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2"
      >
        <button
          onClick={() => setChatbotOpen(true)}
          className="hidden sm:flex items-center gap-1.5 rounded-full border border-line bg-white/95 text-ink px-3.5 py-1.5 text-xs font-semibold shadow-md backdrop-blur-md transition-colors hover:border-gold-deep"
          aria-label="Open guided enquiry helper"
        >
          <span>Quick Enquiry Guide</span>
        </button>

        <div className="relative group">
          <a
            href={buildWhatsAppLink(whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with KIA–Start Up Consult on WhatsApp"
            className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
          >
            <MessageCircle className="h-6 w-6" aria-hidden="true" fill="currentColor" />
          </a>

          <div className="pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-3 hidden sm:group-hover:block transition-opacity duration-200">
            <div className="whitespace-nowrap rounded-lg bg-ink px-3 py-1.5 text-xs font-medium text-paper shadow-lg">
              <span>Chat on WhatsApp</span>
              <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-ink" />
            </div>
          </div>
        </div>
      </aside>

      <WhatsAppChatbot isOpen={chatbotOpen} onClose={() => setChatbotOpen(false)} />
    </>
  );
}
