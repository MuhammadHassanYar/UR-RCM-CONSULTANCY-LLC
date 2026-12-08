import React from 'react';
import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/siteData';

export function WhatsAppButton() {
  return (
    <a
      href={COMPANY_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={`Chat on WhatsApp (${COMPANY_INFO.whatsapp})`}
      aria-label={`Chat with UR RCM Consultancy on WhatsApp at ${COMPANY_INFO.whatsapp}`}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] active:scale-95 text-white shadow-xl shadow-emerald-600/30 ring-2 sm:ring-4 ring-white transition-all duration-200 group print:hidden"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-25 group-hover:animate-ping pointer-events-none" />
      <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-current text-white relative z-10" />
    </a>
  );
}
