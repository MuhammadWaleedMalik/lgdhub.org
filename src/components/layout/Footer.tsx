// src/components/layout/Footer.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaCommentDots,
  FaGem
} from "react-icons/fa";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing with ${email}!`);
      setEmail("");
    }
  };

  return (
    <footer className="relative w-full bg-[#1E1E1E] text-gray-300 font-sans select-none overflow-hidden">
      
      {/* Top Wave Separator */}
      <div className="w-full overflow-hidden leading-none bg-transparent">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px] fill-[#ffffff] scale-y-[-1]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,90.58,27.17,143.76,41.25,200.74,54.65,255,60.34,277.6,62.72,299.78,60.44,321.39,56.44Z" className="fill-white"></path>
        </svg>
      </div>

      <div className="container mx-auto px-4 lg:px-8 pt-12 pb-8">
        {/* 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-gray-800 pb-12">
          
          {/* COLUMN 1: Logo & Company Address */}
          <div className="space-y-5">
            <Link href="/" className="flex flex-col group select-none">
              <div className="flex items-center">
                <div className="bg-white text-[#08543B] font-extrabold text-xl px-2 py-0.5 rounded-sm tracking-tight leading-none">
                  LGD
                </div>
                <div className="text-white font-extrabold text-xl ml-1.5 tracking-wide leading-none uppercase">
                  Hub
                </div>
                <div className="flex flex-col text-[6px] leading-none uppercase font-bold text-gray-400 tracking-tighter ml-1.5 justify-center border-l border-gray-700 pl-1.5">
                  <span>.</span>
                  <span>c</span>
                  <span>o</span>
                  <span>m</span>
                </div>
              </div>
              <div className="text-[7.5px] font-black tracking-[0.24em] uppercase text-gray-400 mt-1.5 leading-none">
                Lab Grown Diamond Market
              </div>
            </Link>

            <p className="text-[13.5px] text-gray-400 leading-relaxed font-medium">
              LGD has revolutionized the diamond business network. We bring licensed diamond traders and retailers from around the world on one tailor-made platform to improve trading of lab grown diamonds globally.
            </p>

            <div className="space-y-1.5 text-[13.5px] text-gray-400 font-medium">
              <p className="text-white font-semibold">Dianet Technologies LLC</p>
              <p>108 OGDEN AVE APT 201,</p>
              <p>JERSEY CITY, NEW JERSEY</p>
              <p>Zip Code : 07307</p>
              <p>
                Email : <a href="mailto:sales@lgdtrade.com" className="hover:text-white transition-colors">sales@lgdtrade.com</a>
              </p>
              <p>
                Contact No : <a href="tel:+16788661515" className="hover:text-white transition-colors">+1 (678) 866-1515 (FOR USA)</a>
              </p>
            </div>
          </div>

          {/* COLUMN 2: About */}
          <div className="space-y-4 lg:pl-10">
            <h3 className="text-[16px] font-bold text-white uppercase tracking-wider relative pb-2 border-b border-gray-800">
              About
            </h3>
            <ul className="space-y-3 text-[14px] font-medium text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/diamond-4c" className="hover:text-white transition-colors">
                  Education
                </Link>
              </li>
              <li>
                <Link href="/contactus" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-[16px] font-bold text-white uppercase tracking-wider relative pb-2 border-b border-gray-800">
              Quick Links
            </h3>
            <ul className="space-y-3 text-[14px] font-medium text-gray-400">
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/diamond-enquiry" className="hover:text-white transition-colors">
                  Diamond Enquiry
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms & Condition
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: Newsletter & Follow Us */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-[16px] font-bold text-white uppercase tracking-wider">
                Sign up For Newsletter
              </h3>
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Enter email id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-[#2A2A2A] text-white border border-gray-700 px-4 py-2 text-sm focus:outline-none focus:border-emerald-600 rounded-sm font-medium"
                />
                <button
                  type="submit"
                  className="w-full md:w-auto bg-[#088A68] hover:bg-[#077759] text-white px-5 py-2 text-xs font-black tracking-widest rounded-sm uppercase transition-colors self-start cursor-pointer h-10 mt-1"
                >
                  Submit
                </button>
              </form>
            </div>

            <div className="space-y-3 pt-2">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                Follow Us
              </h4>
              <div className="flex items-center gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-300 text-gray-800 hover:bg-[#088A68] hover:text-white transition-colors duration-250"
                  aria-label="Facebook"
                >
                  <FaFacebookF className="text-[14px]" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-300 text-gray-800 hover:bg-[#088A68] hover:text-white transition-colors duration-250"
                  aria-label="Twitter"
                >
                  <FaTwitter className="text-[14px]" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-300 text-gray-800 hover:bg-[#088A68] hover:text-white transition-colors duration-250"
                  aria-label="YouTube"
                >
                  <FaYoutube className="text-[14px]" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-300 text-gray-800 hover:bg-[#088A68] hover:text-white transition-colors duration-250"
                  aria-label="Instagram"
                >
                  <FaInstagram className="text-[14px]" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 text-center text-xs md:text-sm font-medium text-gray-500">
          © 2018-2026 LGDHUB . All rights reserved.
        </div>
      </div>

      {/* Floating Action Buttons */}
      
      {/* Floating Bottom-Left Chat Bubble */}
      <a
        href="/contactus"
        className="fixed bottom-5 left-5 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-[#088A68] text-white shadow-lg cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 group"
        title="Live Chat Support"
      >
        <span className="relative flex h-3 w-3 absolute -top-0.5 -right-0.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
        <FaCommentDots className="text-xl" />
      </a>

      {/* Floating Bottom-Right Diamond Portal */}
      <Link
        href="/diamond-4c"
        className="fixed bottom-5 right-5 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-[#0C513F] text-white border border-[#093f31] shadow-lg cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 group"
        title="Explore Diamonds"
      >
        <FaGem className="text-lg group-hover:animate-pulse" />
      </Link>

    </footer>
  );
}
