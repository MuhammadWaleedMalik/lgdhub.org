// src/app/terms/page.tsx
"use client";

import React from "react";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

export default function TermsOfService() {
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
          Terms & Conditions
        </h1>

        {/* Content */}
        <div className="prose max-w-none text-[15px] text-gray-600 leading-relaxed font-medium space-y-6">
          <p className="text-[14px] text-gray-400">Last updated: May 20, 2026</p>

          <p>
            Welcome to LgdHub. By accessing our platform, registering as a B2B member, using our developer API, or submitting bids/asks, you agree to comply with and be bound by the following terms and conditions.
          </p>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            1. B2B Wholesale Focus & Verification
          </h2>
          <p>
            LgdHub is exclusively a business-to-business (B2B) digital trading network. We do not sell retail quantities to individual consumers. During registration, you must provide a valid Tax ID, Business Registration, or Diamond Association membership. We reserve the right to suspend or revoke access to any account that fails compliance checks.
          </p>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            2. Trading Rules, Bids, & Offers
          </h2>
          <p>
            All listings, bids, asks, and negotiation logs entered into the LgdHub dashboard represent binding business proposals:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Listing Accuracy:</strong> Wholesalers and growers must ensure that carat weights, cuts, colors, clarities, and grading report numbers (IGI/GIA/GCAL) are 100% accurate.</li>
            <li><strong>Binding Bids:</strong> When a buyer submits a firm bid on an inventory sheet, they are committed to complete the purchase if the seller accepts the bid within the specified timeframe.</li>
            <li><strong>Payments:</strong> All transactions are settled via wire transfer, verified letter of credit (L/C), or approved ESCROW channels as agreed upon between the buyer and seller. LgdHub is a matching platform and does not hold funds unless explicitly utilizing our ESCROW service.</li>
          </ul>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            3. API Fair Use & Integration
          </h2>
          <p>
            Developers and diamond firms integrating their ERP/Shopify platforms with our Developer API must comply with rate limits (100 requests per minute). Scraping diamond sheets or using API keys to clone prices for public consumer portals without explicit permission is strictly prohibited.
          </p>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            4. Limitation of Liability
          </h2>
          <p>
            LgdHub and its parent Dianet Technologies LLC are not liable for transaction defaults, cargo damage, or delivery delays. Buyers and sellers are responsible for conducting their own due diligence, securing shipping insurance, and checking gemological certificate numbers prior to wire settlement.
          </p>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            5. Governing Law
          </h2>
          <p>
            These terms and conditions are governed by and construed in accordance with the laws of the State of New Jersey, USA. Any legal disputes arising from using our platform shall be subject to the exclusive jurisdiction of the state or federal courts located in Hudson County, New Jersey.
          </p>
        </div>

      </div>
    </div>
  );
}
