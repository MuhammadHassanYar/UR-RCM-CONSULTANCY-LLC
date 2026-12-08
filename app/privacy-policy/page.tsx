import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { COMPANY_INFO } from '@/lib/siteData';

export const metadata: Metadata = {
  title: 'Privacy Policy | UR RCM CONSULTANCY LLC',
  description:
    'Privacy Policy, healthcare data protection commitments, and SMS messaging privacy and consent disclosures.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full py-16 lg:py-24 bg-white">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="space-y-4 border-b border-slate-200 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#0066CC] text-xs font-bold uppercase tracking-wider border border-blue-200">
            Legal &amp; Compliance
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight break-words">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Last Updated: December 2026 · {COMPANY_INFO.legalName}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs sm:text-sm">
            <a
              href="#sms-privacy"
              className="font-semibold text-[#0066CC] hover:underline"
            >
              Jump to SMS Privacy &amp; Consent ↓
            </a>
            <span aria-hidden="true" className="text-slate-300">|</span>
            <Link
              href="/terms#sms-terms"
              className="font-semibold text-slate-600 hover:text-[#0066CC] hover:underline"
            >
              SMS Terms &amp; Conditions
            </Link>
            <span aria-hidden="true" className="text-slate-300">|</span>
            <Link
              href="/terms"
              className="font-semibold text-slate-600 hover:text-[#0066CC] hover:underline"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>

        {/* Policy Sections */}
        <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          {/* Overview */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Privacy Policy Overview</h2>
            <p>
              At Pharmacare Billing Solution LLC, we are committed to protecting the privacy and security of our clients&apos; personal information. This Privacy Policy explains how we collect, use, and safeguard your personal data.
            </p>
            <p>
              {COMPANY_INFO.legalName} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting the privacy, confidentiality, and security of information entrusted to us by healthcare providers, medical practices, clinical organizations, and visitors to our website. Our operations are designed with strict healthcare privacy, administrative safeguards, and regulatory considerations in mind.
            </p>
          </section>

          {/* Collection of Personal Information */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Collection of Personal Information</h2>
            <p>
              We may collect personal information such as names, addresses, email addresses, and phone numbers when you engage with our services.
            </p>
            <p>
              This information is collected through voluntary submissions, interactions with our website, and communications with our customer service representatives. When you submit inquiries, schedule consultations, or enter into consulting service agreements, this may also include:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm">
              <li>Contact names, professional roles, practice or clinic names, and physical addresses.</li>
              <li>Practice contact details including business telephone numbers and corporate email addresses.</li>
              <li>Operational details regarding your EHR systems, clearinghouses, specialties, and billing volumes.</li>
              <li>Website telemetry data collected automatically for diagnostic, analytics, and security purposes.</li>
            </ul>
          </section>

          {/* Usage of Personal Information */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. Usage of Personal Information</h2>
            <p>We use personal information to:</p>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
              <li>Communicate with clients.</li>
              <li>Process service requests.</li>
              <li>Provide customer support.</li>
              <li>Improve our services.</li>
              <li>Personalize user experiences.</li>
              <li>Send relevant service updates and promotional communications where appropriate consent has been provided.</li>
            </ul>
            <p>
              We also use collected information to provide, manage, and optimize our consulting and billing services, process claims, communicate with practice leadership, and fulfill our contractual and legal obligations.
            </p>
            <p className="font-medium text-slate-800">
              We do not sell, trade, or share customer information with third-party companies for their marketing purposes.
            </p>
          </section>

          {/* SMS Privacy and Consent */}
          <section
            id="sms-privacy"
            className="scroll-mt-28 p-5 sm:p-6 rounded-2xl bg-emerald-50/50 border border-emerald-200/80 space-y-3"
          >
            <h2 className="text-xl font-bold text-slate-900">4. SMS Privacy and Consent</h2>
            <p>
              Information collected through SMS consent, including phone numbers and SMS opt-in records, is used solely for communication purposes related to Pharmacare Billing Solution LLC services.
            </p>
            <p className="font-bold text-slate-900">
              SMS opt-in information, consent, and phone numbers collected for SMS communication purposes will not be shared with third parties or affiliate companies for marketing purposes.
            </p>
            <p>
              Providing SMS consent is optional. Customers may withdraw their consent at any time by replying <strong>STOP</strong> to an SMS message. For complete messaging rules, frequency, and carrier disclosures, please review our{' '}
              <Link href="/terms#sms-terms" className="text-[#0066CC] font-semibold hover:underline">
                SMS Terms &amp; Conditions
              </Link>
              .
            </p>
          </section>

          {/* Protected Health Information (PHI) */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              5. Protected Health Information (PHI) &amp; Business Associate Relationships
            </h2>
            <p>
              In performing Revenue Cycle Management, medical billing, clinical coding, and accounts receivable follow-up services for covered entities, {COMPANY_INFO.legalName} operates as a Business Associate. All handling of Protected Health Information (PHI) is governed by formal Business Associate Agreements (BAAs), executing physical, technical, and administrative safeguards designed to maintain confidentiality, integrity, and availability of electronic PHI.
            </p>
          </section>

          {/* Practices for Sharing Information */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">6. Practices for Sharing Information</h2>
            <p>
              Customer information may only be shared with insurance companies when necessary for claim submissions and as authorized under the applicable legally signed contract.
            </p>
            <p className="font-medium text-slate-800">
              We do not share SMS consent information or SMS opt-in phone numbers with third parties or affiliates for marketing purposes.
            </p>
          </section>

          {/* Data Security Measures */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">7. Data Security Measures</h2>
            <p>
              We implement industry-recognized technical and administrative security controls, including encrypted data transmission (SSL/TLS), role-based access restrictions, multi-factor authentication, audit logging, and secure infrastructure.
            </p>
          </section>

          {/* Opt-Out Options */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">8. Opt-Out Options</h2>
            <p>
              Clients may opt out of promotional communications at any time.
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
              <li>
                For SMS communications, reply <strong>STOP</strong> to any message to unsubscribe.
              </li>
              <li>
                For assistance with SMS communications, reply <strong>HELP</strong> or{' '}
                <Link href="/contact" className="text-[#0066CC] font-semibold hover:underline">
                  contact us directly
                </Link>
                .
              </li>
            </ul>
            <p>
              Opting out of promotional communications does not affect essential service-related communications where legally permitted.
            </p>
          </section>

          {/* Changes to Privacy Policy */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">9. Changes to Privacy Policy</h2>
            <p>
              We reserve the right to update this Privacy Policy to reflect changes in our practices or legal requirements.
            </p>
            <p>Any changes will be published on this website.</p>
          </section>

          {/* Contact Us */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">10. Contact Us</h2>
            <p>
              For questions or concerns regarding this Privacy Policy or our data-handling practices, please contact:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 space-y-2">
                <div>
                  <strong className="text-slate-900">Company:</strong> Pharmacare Billing Solution LLC
                </div>
                <div>
                  <strong className="text-slate-900">Email:</strong>{' '}
                  <a
                    href="mailto:info@pcaresolution.com"
                    className="text-[#0066CC] hover:underline break-all"
                  >
                    info@pcaresolution.com
                  </a>
                </div>
                <div>
                  <strong className="text-slate-900">Phone:</strong>{' '}
                  <a
                    href="tel:+12765829648"
                    className="text-[#0066CC] hover:underline"
                  >
                    (276) 582-9648
                  </a>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 space-y-1.5">
                <div className="font-bold text-slate-900">{COMPANY_INFO.legalName}</div>
                <div>
                  {COMPANY_INFO.address.street}, {COMPANY_INFO.address.city},{' '}
                  {COMPANY_INFO.address.state} {COMPANY_INFO.address.zip}
                </div>
                <div>
                  Phone:{' '}
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="text-[#0066CC] hover:underline"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
                <div>
                  Email:{' '}
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-[#0066CC] hover:underline break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Related Legal Pages */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm">
          <span className="text-slate-500">Related Legal Documentation:</span>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/terms"
              className="font-semibold text-[#0066CC] hover:underline"
            >
              Terms &amp; Conditions →
            </Link>
            <Link
              href="/terms#sms-terms"
              className="font-semibold text-[#0066CC] hover:underline"
            >
              SMS Terms &amp; Conditions →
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
