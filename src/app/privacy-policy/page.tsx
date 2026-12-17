// src/app/privacy-policy/page.tsx
"use client";

import React from "react";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

export default function PrivacyPolicy() {
  return (
    <div className="w-full bg-white py-16">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl space-y-8">
        
        {/* Back Link */}
        <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-accent font-bold text-[13.5px] transition-colors">
          <FaArrowLeft className="text-[10px]" />
          <span>Back to Home</span>
        </Link>

        {/* Title */}
        <h1 className="text-3xl font-black text-gray-900 leading-tight uppercase underline-accent">
          Privacy Policy
        </h1>

        {/* Content */}
        <div className="prose max-w-none text-[15px] text-gray-600 leading-relaxed font-medium space-y-6">
          <p className="text-[14px] text-gray-400">Last updated: May 20, 2026</p>

          <p>
            At LgdHub, operated by Dianet Technologies LLC, we take the privacy of our wholesale diamond clients, growers, and brokers seriously. This Privacy Policy describes how we collect, use, and safeguard your business and personal information when you use our website, developer API, and bidding platform.
          </p>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            1. Information We Collect
          </h2>
          <p>
            We collect information necessary to verify corporate credentials and facilitate B2B transactions:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Business Identity:</strong> Company Name, Registration/Tax ID, physical offices, and trading licenses.</li>
            <li><strong>Trader Context:</strong> Representative's name, corporate email address, contact number, and trading role.</li>
            <li><strong>Transaction & Stock Data:</strong> Diamond inventory sheets uploaded via spreadsheet or API, live bids, inquiries, and negotiation logs.</li>
          </ul>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            2. How We Use Your Information
          </h2>
          <p>
            We use the collected business data strictly for marketplace operations and compliance:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>To verify corporate credentials before granting trading access.</li>
            <li>To process and route live bids, inquiries, and diamond orders between members.</li>
            <li>To maintain API server traffic and manage developer credentials.</li>
            <li>To resolve transaction disputes and enforce marketplace safety regulations.</li>
          </ul>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            3. Data Security & Disclosures
          </h2>
          <p>
            LgdHub does not sell, rent, or trade your inventory or contact data to retail marketing organizations. We only share trading sheets with verified members logged into our exchange, and disclose shipping data to nominated logistics companies for contract fulfillment. We protect credentials and API keys with enterprise-level encryption and secure hashing protocols.
          </p>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            4. Contact Our Compliance Team
          </h2>
          <p>
            If you have questions about this policy, or wish to update or delete your corporate information from our active databases, please email us at <a href="mailto:contact@lgdhub.invalid" className="text-primary hover:underline font-bold">contact@lgdhub.invalid</a>.
          </p>
        </div>

      </div>
    </div>
  );
}
