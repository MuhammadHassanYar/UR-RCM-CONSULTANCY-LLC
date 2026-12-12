import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { COMPANY_INFO } from '@/lib/siteData';

export const metadata: Metadata = {
  title: 'Terms & Conditions & SMS Messaging Terms | UR RCM CONSULTANCY LLC',
  description:
    'Terms and Conditions of service and SMS Messaging Terms & Conditions, including SMS consent, message types, frequency, fees, opt-out methods, and standard disclosures.',
};

export default function TermsPage() {
  return (
    <div className="w-full py-16 lg:py-24 bg-white">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Page Header */}
        <div className="space-y-4 border-b border-slate-200 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#0066CC] text-xs font-bold uppercase tracking-wider border border-blue-200">
            Terms of Use
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight break-words">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Effective Date: December 2026 · {COMPANY_INFO.legalName}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs sm:text-sm">
            <a
              href="#sms-terms"
              className="font-semibold text-[#0066CC] hover:underline"
            >
              Jump to SMS Messaging Terms &amp; Conditions ↓
            </a>
            <span aria-hidden="true" className="text-slate-300">|</span>
            <Link
              href="/privacy-policy"
              className="font-semibold text-slate-600 hover:text-[#0066CC] hover:underline"
            >
              View Privacy Policy
            </Link>
          </div>
        </div>

        {/* General Terms & Conditions */}
        <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Acceptance of Terms</h2>
            <p>
              By accessing our website or utilizing the consulting, medical billing, or revenue cycle advisory services of {COMPANY_INFO.legalName}, you agree to be bound by these Terms and Conditions, as well as any Master Service Agreement (MSA) or Business Associate Agreement (BAA) executed between your practice and our firm.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Professional Services &amp; Scope</h2>
            <p>
              {COMPANY_INFO.legalName} provides administrative, revenue cycle management, medical billing, clinical coding, and accounts receivable consultancy. We assist healthcare providers in navigating billing rules and payer interactions based on documentation provided by the practice.
            </p>
            <p>
              The client medical practice remains ultimately responsible for clinical care delivery, clinical charting accuracy, and physician medical decision-making.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. Intellectual Property</h2>
            <p>
              All proprietary materials, workflows, documentation templates, website text, brand marks, and software layouts displayed on this website are the intellectual property of {COMPANY_INFO.legalName} and are protected by United States and international copyright laws.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. Limitation of Liability</h2>
            <p>
              While {COMPANY_INFO.legalName} applies the highest degree of care and diligence to billing, claim scrubbing, and appeal workflows, reimbursement outcomes remain dependent upon third-party payer medical policies, patient plan deductibles, and timely filing rules.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">5. Governing Law &amp; Jurisdiction</h2>
            <p>
              These terms are governed by and construed in accordance with the laws of the State of Texas, without regard to conflict of law principles. Any legal proceeding arising out of these terms shall be brought in Travis County, Texas.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">6. Contact Information</h2>
            <p>
              For legal notices or questions regarding these terms, please contact:
            </p>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 space-y-1">
              <div className="font-bold text-slate-900">{COMPANY_INFO.legalName}</div>
              <div>{COMPANY_INFO.address.street}</div>
              <div>{COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} {COMPANY_INFO.address.zip}</div>
              <div>Phone / WhatsApp: {COMPANY_INFO.whatsapp}</div>
              <div>Email: {COMPANY_INFO.email}</div>
            </div>
          </section>
        </div>

        {/* SMS Messaging Terms & Conditions */}
        <div
          id="sms-terms"
          className="scroll-mt-28 pt-10 border-t-2 border-slate-200 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-[#00A859] text-xs font-bold uppercase tracking-wider border border-emerald-200">
              Messaging Compliance
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight break-words">
              SMS Messaging Terms &amp; Conditions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Please review these terms carefully before opting in to receive SMS text messages.
            </p>
          </div>

          <section className="space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              1. SMS Consent Communication
            </h3>
            <p>
              Information ({COMPANY_INFO.whatsapp}) obtained as part of the SMS consent process will not be shared with third parties or affiliate companies for marketing purposes.
            </p>
            <p className="font-medium text-slate-800">
              SMS opt-in or phone numbers collected for SMS communication purposes are not shared with any third party or affiliate company for marketing purposes.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              2. Types of SMS Communications
            </h3>
            <p>
              If you have consented to receive text messages from {COMPANY_INFO.legalName}, you may receive SMS messages related to the following:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
              <li>Contract signing reminders</li>
              <li>Meeting reminders</li>
              <li>Appointment reminders</li>
              <li>Follow-up messages</li>
              <li>Billing inquiries</li>
            </ul>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Example message:
              </div>
              <p className="italic text-slate-800">
                &ldquo;Hello, this is a reminder that we have a scheduled meeting. Reply STOP to opt out of SMS messaging at any time.&rdquo;
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              3. Message Frequency
            </h3>
            <p>
              Message frequency may vary depending on the type of communication.
            </p>
            <p>
              You may receive up to 20 SMS messages per week regarding meetings, contracts, appointments, billing inquiries, and other service-related communications.
            </p>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Example:
              </div>
              <p className="italic text-slate-800">
                &ldquo;Message frequency may vary. You may receive up to 20 SMS messages per week regarding your meetings, contracts, appointments, and billing.&rdquo;
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              4. Potential Fees for SMS Messaging
            </h3>
            <p>
              Standard message and data rates may apply depending on your mobile carrier&apos;s pricing plan. These fees may vary depending on whether messages are sent domestically or internationally.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              5. Opt-In Method
            </h3>
            <p>
              You may opt in to receive SMS messages from {COMPANY_INFO.legalName} through the following method:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
              <li>
                By submitting a website form, including our{' '}
                <Link href="/contact" className="text-[#0066CC] font-semibold hover:underline">
                  Contact Us form
                </Link>
                , and explicitly selecting the SMS consent checkbox.
              </li>
            </ul>
            <p>
              SMS consent is optional and separate from other form permissions. Consent to receive SMS messages is not required to submit a general inquiry or receive services.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              6. Opt-Out Method
            </h3>
            <p>
              You can opt out of receiving SMS messages at any time by replying &ldquo;STOP&rdquo; to any SMS message you receive from us.
            </p>
            <p>
              Alternatively, you may contact us directly to request removal from our SMS messaging list.
            </p>
            <p>
              After opting out, you will no longer receive SMS messages unless you explicitly opt in again.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              7. Help and Support
            </h3>
            <p>
              If you experience any issues with our SMS messaging service, reply with the keyword &ldquo;HELP&rdquo;.
            </p>
            <p>
              Alternatively, you can contact us directly through our{' '}
              <Link href="/contact" className="text-[#0066CC] font-semibold hover:underline">
                Contact Us page
              </Link>
              .
            </p>
            <p>
              If you do not wish to receive SMS messages, simply leave the SMS consent checkbox unchecked when submitting a website form.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              8. Standard Messaging Disclosures
            </h3>
            <div className="p-5 rounded-2xl bg-blue-50/60 border border-blue-200/80">
              <ul className="list-disc pl-5 space-y-2 text-slate-800 text-sm">
                <li>Message and data rates may apply.</li>
                <li>You can opt out at any time by texting <strong>STOP</strong>.</li>
                <li>
                  For assistance, text <strong>HELP</strong> or visit our{' '}
                  <Link href="/privacy-policy" className="text-[#0066CC] font-semibold hover:underline">
                    Privacy Policy
                  </Link>{' '}
                  and{' '}
                  <Link href="/terms" className="text-[#0066CC] font-semibold hover:underline">
                    Terms and Conditions
                  </Link>{' '}
                  pages.
                </li>
                <li>Message frequency may vary.</li>
                <li>
                  SMS consent and phone numbers collected for SMS purposes will not be shared with third parties or affiliates for marketing purposes.
                </li>
              </ul>
            </div>
          </section>
        </div>

        {/* Related Legal Pages */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm">
          <span className="text-slate-500">Related Legal Documentation:</span>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/privacy-policy"
              className="font-semibold text-[#0066CC] hover:underline"
            >
              Privacy Policy →
            </Link>
            <Link
              href="/contact"
              className="font-semibold text-slate-700 hover:text-[#0066CC] hover:underline"
            >
              Contact Us →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
