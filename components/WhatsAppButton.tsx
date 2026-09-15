'use client';

import React, { useState } from 'react';
import { MessageCircle, X, Send, CheckCheck, Sparkles, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/siteData';

export function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappLink = COMPANY_INFO.whatsappUrl;

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end print:hidden">
      {/* Popover Preview Card for Desktop/Tablet */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="WhatsApp practice consultation chat box"
          className="mb-3 w-[calc(100vw-2rem)] max-w-sm rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-200"
        >
          {/* Header */}
          <div className="bg-[#128C7E] bg-gradient-to-r from-[#075E54] to-[#128C7E] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white border border-white/30">
                <MessageCircle className="w-5 h-5" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#25D366] ring-2 ring-[#075E54]" />
              </div>
              <div>
                <div className="text-sm font-bold flex items-center gap-1.5">
                  <span>UR RCM Advisory</span>
                  <Sparkles className="w-3 h-3 text-amber-300" />
                </div>
                <div className="text-[11px] text-emerald-100 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
                  <span>Online • Practice Specialists</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp chat preview"
              className="p-1 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Bubble Body */}
          <div className="p-4 bg-slate-50 space-y-3">
            <div className="p-3.5 rounded-2xl rounded-tl-none bg-white border border-slate-200/90 text-xs sm:text-sm text-slate-700 shadow-xs space-y-1.5">
              <p className="font-semibold text-slate-900">
                Welcome to UR RCM CONSULTANCY LLC!
              </p>
              <p className="text-slate-600 leading-relaxed text-xs">
                Have questions about billing, coding audits, credentialing, or denial recovery? Connect with our Austin team directly on WhatsApp.
              </p>
              <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400">
                <span className="font-medium text-slate-500">{COMPANY_INFO.whatsapp}</span>
                <span className="flex items-center gap-0.5 text-blue-500">
                  <CheckCheck className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Quick Action Button */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-all duration-200 group"
            >
              <MessageCircle className="w-4 h-4 fill-current shrink-0" />
              <span>Start Chat on WhatsApp</span>
              <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 shrink-0" />
            </a>

            <div className="text-center">
              <span className="text-[10px] text-slate-400">
                Direct Line: {COMPANY_INFO.whatsapp} • Mon–Fri 8am–6pm CST
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main Trigger Button */}
      <div className="flex items-center gap-2">
        {/* Desktop Helper Tooltip / Label */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 text-slate-800 text-xs font-bold shadow-lg border border-slate-200 hover:border-emerald-300 transition-all duration-200 backdrop-blur-xs group"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#25D366]" />
          </span>
          <span>Chat on WhatsApp</span>
          <span className="text-[10px] text-slate-400 font-normal">
            ({COMPANY_INFO.whatsapp})
          </span>
        </button>

        {/* Primary Circular Action Button */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            // On desktop, user might toggle the popover if they wish, but clicking button directly opens WhatsApp
            // If popover is already open, it opens WhatsApp
          }}
          aria-label={`Chat with UR RCM Consultancy on WhatsApp at ${COMPANY_INFO.whatsapp}`}
          className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] active:scale-95 text-white shadow-xl shadow-emerald-600/30 ring-4 ring-white transition-all duration-200 group"
        >
          {/* Subtle Ripple Wave */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-25 group-hover:animate-ping pointer-events-none" />

          {/* Icon */}
          <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-current text-white relative z-10" />

          {/* Online status indicator */}
          <span className="absolute top-0.5 right-0.5 sm:top-1 sm:right-1 w-3 sm:w-3.5 h-3 sm:h-3.5 bg-emerald-300 border-2 border-white rounded-full z-20" />
        </a>
      </div>
    </div>
  );
}
