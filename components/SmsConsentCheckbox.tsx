'use client';

import React from 'react';
import Link from 'next/link';
import { COMPANY_INFO } from '@/lib/siteData';

interface SmsConsentCheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  onLinkClick?: () => void;
}

export function SmsConsentCheckbox({
  id,
  checked,
  onChange,
  onLinkClick,
}: SmsConsentCheckboxProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 sm:p-4 space-y-2">
      <div className="flex items-start gap-3">
        <input
          id={id}
          name="smsConsent"
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-[#0066CC] focus:ring-2 focus:ring-[#0066CC] focus:ring-offset-1 cursor-pointer"
        />
        <label
          htmlFor={id}
          className="text-xs text-slate-600 leading-relaxed cursor-pointer select-none min-w-0 flex-1"
        >
          <span className="font-semibold text-slate-800 mr-1">(Optional)</span>
          I consent to receive SMS text messages from {COMPANY_INFO.legalName} at the phone number provided. These messages may include contract signing reminders, meeting reminders, appointment reminders, follow-up messages, and billing inquiries. Message frequency may vary, up to 20 messages per week. Message and data rates may apply. Reply STOP to opt out or HELP for assistance. Consent is not a condition of purchase or receiving services.
        </label>
      </div>
      <div className="pl-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
        <span>Review our legal disclosures:</span>
        <Link
          href="/privacy-policy"
          onClick={onLinkClick}
          className="font-semibold text-[#0066CC] hover:underline"
        >
          Privacy Policy
        </Link>
        <span aria-hidden="true" className="text-slate-300">•</span>
        <Link
          href="/terms"
          onClick={onLinkClick}
          className="font-semibold text-[#0066CC] hover:underline"
        >
          Terms &amp; Conditions
        </Link>
        <span aria-hidden="true" className="text-slate-300">•</span>
        <Link
          href="/terms#sms-terms"
          onClick={onLinkClick}
          className="font-semibold text-[#0066CC] hover:underline"
        >
          SMS Terms &amp; Conditions
        </Link>
      </div>
    </div>
  );
}
