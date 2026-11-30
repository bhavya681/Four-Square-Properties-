"use client";

import { useState } from "react";
import { IconPhone, IconWhatsApp } from "@/components/icons";
import { contact } from "@/lib/config";
import { generalEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import { Chatbot } from "@/components/chat/Chatbot";

export function WhatsAppButton() {
  const [chatOpen, setChatOpen] = useState(false);
  return (
    <>
      {!chatOpen && (
        <div className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 sm:inset-x-auto sm:bottom-5 sm:right-4">
          <div className="grid w-full grid-cols-3 gap-2 rounded-2xl border border-line/70 bg-white/95 p-2 shadow-lg backdrop-blur sm:flex sm:w-auto sm:flex-col sm:gap-3 sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none">
            <a
              href={`tel:+${contact.phoneTel}`}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-sky text-navy shadow-sm transition hover:scale-[1.02] sm:h-14 sm:w-14 sm:rounded-full sm:bg-navy sm:text-white sm:shadow-lg"
              aria-label="Call now"
            >
              <IconPhone size={22} className="sm:hidden" />
              <IconPhone size={26} className="hidden sm:block sm:text-white" />
              <span className="text-xs font-semibold sm:hidden">Call</span>
            </a>
            <a
              href={whatsappUrl(generalEnquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-100 text-emerald-700 shadow-sm transition hover:scale-[1.02] sm:h-14 sm:w-14 sm:rounded-full sm:bg-emerald-700 sm:text-white sm:shadow-lg"
              aria-label="Chat on WhatsApp"
            >
              <IconWhatsApp size={24} className="sm:hidden" />
              <IconWhatsApp size={28} className="hidden sm:block sm:text-white" />
              <span className="text-xs font-semibold sm:hidden">WhatsApp</span>
            </a>
            <button
              type="button"
              className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gray-200 text-gray-700 shadow-sm transition hover:scale-[1.02] sm:h-14 sm:w-14 sm:rounded-full sm:bg-gray-700 sm:text-white sm:shadow-lg"
              onClick={() => setChatOpen(true)}
              aria-haspopup="dialog"
              aria-label="Property Assistant"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="sm:hidden" aria-hidden>
                <rect x="4" y="7" width="16" height="12" rx="3" />
                <path d="M12 7V4M9 4h6" />
                <circle cx="9" cy="13" r="1.2" fill="currentColor" />
                <circle cx="15" cy="13" r="1.2" fill="currentColor" />
                <path d="M9 17h6" />
              </svg>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="hidden sm:block sm:text-white" aria-hidden>
                <rect x="4" y="7" width="16" height="12" rx="3" />
                <path d="M12 7V4M9 4h6" />
                <circle cx="9" cy="13" r="1.2" fill="currentColor" />
                <circle cx="15" cy="13" r="1.2" fill="currentColor" />
                <path d="M9 17h6" />
              </svg>
              <span className="text-xs font-semibold sm:hidden">Assistant</span>
            </button>
          </div>
        </div>
      )}
      <Chatbot open={chatOpen} onOpenChange={setChatOpen} hideTrigger />
    </>
  );
}