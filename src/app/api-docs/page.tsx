// src/app/api-docs/page.tsx
"use client";

import React from "react";
import Link from "next/link";
import { FaArrowLeft, FaCode, FaKey, FaServer } from "react-icons/fa";

export default function ApiDocs() {
  return (
    <div className="w-full bg-[#FCFDFD] py-16 font-sans">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl space-y-8">
        
        {/* Back Link */}
        <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-accent font-bold text-[13.5px] transition-colors">
          <FaArrowLeft className="text-[10px]" />
          <span>Back to Home</span>
        </Link>

        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight underline-accent pb-2">
            LgdHub Developer API Documentation
          </h1>
          <p className="text-[#08543B] font-semibold text-sm">
            Integrate live lab-grown diamond inventories and bidding pipelines into your B2B applications.
          </p>
        </div>

        {/* Overview */}
        <div className="prose max-w-none text-[15px] text-gray-600 leading-relaxed font-medium space-y-6">
          <p>
            The LgdHub REST API allows verified merchants and software developers to programmatically upload inventories, query live listings, check certificate data, and submit bids. Our API uses JSON payloads, standard HTTP response codes, and Bearer token authentication.
          </p>

          {/* Section 1: Authentication */}
          <div className="bg-white border border-gray-150 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <FaKey className="text-emerald-700" />
              <span>1. Authentication</span>
            </h3>
            <p className="text-sm">
              To request an API key, register a developer account in our register screen, navigate to the Developer Tab, and generate a key. Include this key in the header of all HTTP requests:
            </p>
            <pre className="bg-gray-900 text-gray-300 p-4 rounded-lg text-xs font-mono">
Authorization: Bearer YOUR_API_KEY
            </pre>
          </div>

          {/* Section 2: Endpoints */}
          <div className="bg-white border border-gray-150 rounded-2xl p-6 space-y-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <FaServer className="text-emerald-700" />
              <span>2. Diamond Search Endpoint</span>
            </h3>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="bg-emerald-600 text-white font-extrabold text-[11px] px-2 py-0.5 rounded uppercase">GET</span>
                <code className="text-xs font-bold text-gray-800">https://api.lgdhub.com/v1/diamonds</code>
              </div>
              <p className="text-sm">
                Queries our central database for active CVD/HPHT diamond sheets. Use query parameters like <code className="text-xs font-bold text-[#08543B]">shape</code>, <code className="text-xs font-bold text-[#08543B]">carat_min</code>, <code className="text-xs font-bold text-[#08543B]">color</code>, and <code className="text-xs font-bold text-[#08543B]">clarity</code>.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                <FaCode />
                <span>Example Node.js request:</span>
              </h4>
              <pre className="bg-gray-900 text-gray-300 p-4 rounded-lg text-xs font-mono overflow-x-auto">
{`const axios = require('axios');

axios.get('https://api.lgdhub.com/v1/diamonds', {
  params: {
    shape: 'Oval',
    carat_min: 1.5,
    color: 'E',
    clarity: 'VVS2'
  },
  headers: {
    'Authorization': 'Bearer lgd_live_prod_59c878e12c5b'
  }
})
.then(response => {
  console.log(\`Found \${response.data.total_results} diamonds.\`);
})
.catch(error => {
  console.error(error);
});`}
              </pre>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
