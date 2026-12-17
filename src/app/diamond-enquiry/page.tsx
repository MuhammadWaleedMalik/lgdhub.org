// src/app/diamond-enquiry/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  FaGem,
  FaLock,
  FaEnvelope,
  FaUser,
  FaBuilding,
  FaPhone,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const shapes = ["Round Brilliant", "Princess", "Oval", "Cushion", "Emerald", "Pear", "Marquise", "Radiant", "Asscher", "Heart"];
const colors = ["D", "E", "F", "G", "H", "I", "J", "K", "L"];
const clarities = ["FL", "IF", "VVS1", "VVS2", "VS1", "VS2", "SI1", "SI2", "I1", "I2"];
const cuts = ["Ideal", "Excellent", "Very Good", "Good", "Fair"];
const types = ["CVD", "HPHT", "Both (CVD & HPHT)"];
const quantities = ["1-5 carats", "5-20 carats", "20-50 carats", "50-100 carats", "100+ carats", "Custom"];

export default function DiamondEnquiryPage() {
  const { isLoggedIn, user } = useAuth();
  const userEmail = user?.email;
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    companyName: "",
    email: userEmail || "",
    phone: "",
    shape: "Round Brilliant",
    caratMin: "",
    caratMax: "",
    color: "F",
    clarity: "VS1",
    cut: "Excellent",
    lgdType: "CVD",
    quantity: "1-5 carats",
    budget: "",
    timeline: "",
    notes: "",
  });

  useEffect(() => {
    if (userEmail) setForm((f) => ({ ...f, email: userEmail }));
  }, [userEmail]);

  const set = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  /* ── GUEST WALL ────────────────────────────────────────────── */
  if (!isLoggedIn) {
    return (
      <div className="min-h-[80vh] bg-gradient-to-br from-[#0a140f] to-[#061009] flex items-center justify-center px-4 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="max-w-md w-full text-center"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-900/40 border border-emerald-700/40 flex items-center justify-center">
            <FaLock className="text-3xl text-emerald-400" />
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
            Members-Only Page
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            The Diamond Enquiry form is exclusively available to verified LGDHub members.
            Please log in or create an account to submit your diamond requirements to our team.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href={`/login?redirect=/diamond-enquiry`}
              className="flex items-center justify-center gap-2 px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm uppercase tracking-wide transition-colors duration-200 shadow-lg shadow-emerald-900/40"
            >
              <FaLock className="text-xs" /> Log In to Continue
            </Link>
            <Link
              href="/register"
              className="flex items-center justify-center gap-2 px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-sm uppercase tracking-wide border border-white/20 transition-colors duration-200"
            >
              Create Account <FaArrowRight className="text-xs" />
            </Link>
          </div>
          <p className="text-gray-600 text-xs mt-6">
            Already verified?{" "}
            <Link href="/login" className="text-emerald-400 hover:underline font-semibold">
              Sign in here
            </Link>
          </p>
        </motion.div>
      </div>
    );
  }

  /* ── SUCCESS STATE ─────────────────────────────────────────── */
  if (submitted) {
    return (
      <div className="min-h-[80vh] bg-gradient-to-br from-[#0a140f] to-[#061009] flex items-center justify-center px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-lg w-full text-center"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-emerald-500/20 border-2 border-emerald-500/50 flex items-center justify-center">
            <FaCheckCircle className="text-4xl text-emerald-400" />
          </div>
          <h2 className="text-3xl font-extrabold text-white mb-3">Enquiry Submitted!</h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-2">
            Thank you, <span className="text-emerald-400 font-bold">{form.fullName || "Trader"}</span>. Your diamond enquiry has been received.
          </p>
          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            Our sourcing team will review your specifications and contact you at{" "}
            <span className="text-white font-semibold">{form.email}</span> within 24 hours.
          </p>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-left space-y-2 mb-8">
            <div className="flex justify-between text-sm"><span className="text-gray-500">Shape</span><span className="text-white font-semibold">{form.shape}</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Carat Range</span><span className="text-white font-semibold">{form.caratMin} – {form.caratMax} ct</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Color / Clarity</span><span className="text-white font-semibold">{form.color} / {form.clarity}</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Type</span><span className="text-white font-semibold">{form.lgdType}</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Quantity</span><span className="text-white font-semibold">{form.quantity}</span></div>
          </div>
          <button
            onClick={() => { setSubmitted(false); setForm({ fullName: "", companyName: "", email: userEmail || "", phone: "", shape: "Round Brilliant", caratMin: "", caratMax: "", color: "F", clarity: "VS1", cut: "Excellent", lgdType: "CVD", quantity: "1-5 carats", budget: "", timeline: "", notes: "" }); }}
            className="px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm uppercase tracking-wide transition-colors duration-200"
          >
            Submit Another Enquiry
          </button>
        </motion.div>
      </div>
    );
  }

  /* ── FORM ──────────────────────────────────────────────────── */
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a140f] via-[#07100b] to-[#050c07] py-16 px-4 font-sans">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
            <FaGem /> Authenticated Member
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-3">
            Diamond{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
              Enquiry Form
            </span>
          </h1>
          <p className="text-gray-400 text-base max-w-xl mx-auto">
            Tell us exactly what you need. Our sourcing team will personally review your requirements and reach out within 24 hours.
          </p>
          <p className="text-xs text-emerald-500 mt-3 font-medium">
            Logged in as: <span className="text-emerald-300 font-bold">{userEmail}</span>
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-10 space-y-8 shadow-2xl shadow-black/60 backdrop-blur-sm"
        >

          {/* Section 1: Contact Info */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5 flex items-center gap-2">
              <FaUser className="text-emerald-400" /> Contact Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">Full Name *</label>
                <div className="relative">
                  <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs" />
                  <input type="text" required value={form.fullName} onChange={e => set("fullName", e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="John Doe" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">Company Name</label>
                <div className="relative">
                  <FaBuilding className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs" />
                  <input type="text" value={form.companyName} onChange={e => set("companyName", e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="Jewelry Corp Ltd" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">Email Address *</label>
                <div className="relative">
                  <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs" />
                  <input type="email" required value={form.email} onChange={e => set("email", e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="sourcing@company.com" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">Phone Number</label>
                <div className="relative">
                  <FaPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs" />
                  <input type="tel" value={form.phone} onChange={e => set("phone", e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="+1 (678) 000-0000" />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10" />

          {/* Section 2: Diamond Specs */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5 flex items-center gap-2">
              <FaGem className="text-emerald-400" /> Diamond Specifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Shape */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">Diamond Shape *</label>
                <select required value={form.shape} onChange={e => set("shape", e.target.value)}
                  className="w-full bg-[#0d1f17] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors">
                  {shapes.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              {/* LGD Type */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">LGD Type *</label>
                <select required value={form.lgdType} onChange={e => set("lgdType", e.target.value)}
                  className="w-full bg-[#0d1f17] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors">
                  {types.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              {/* Carat Range */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">Carat Min *</label>
                <input type="number" required min="0.01" step="0.01" value={form.caratMin} onChange={e => set("caratMin", e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="e.g. 0.50" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">Carat Max *</label>
                <input type="number" required min="0.01" step="0.01" value={form.caratMax} onChange={e => set("caratMax", e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="e.g. 2.00" />
              </div>
              {/* Color */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">Color Grade *</label>
                <select required value={form.color} onChange={e => set("color", e.target.value)}
                  className="w-full bg-[#0d1f17] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors">
                  {colors.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              {/* Clarity */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">Clarity Grade *</label>
                <select required value={form.clarity} onChange={e => set("clarity", e.target.value)}
                  className="w-full bg-[#0d1f17] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors">
                  {clarities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              {/* Cut */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">Cut Grade *</label>
                <select required value={form.cut} onChange={e => set("cut", e.target.value)}
                  className="w-full bg-[#0d1f17] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors">
                  {cuts.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              {/* Quantity */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">Quantity / Volume *</label>
                <select required value={form.quantity} onChange={e => set("quantity", e.target.value)}
                  className="w-full bg-[#0d1f17] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors">
                  {quantities.map(q => <option key={q} value={q}>{q}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10" />

          {/* Section 3: Budget & Timeline */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Budget & Timeline</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">Budget Range (USD)</label>
                <input type="text" value={form.budget} onChange={e => set("budget", e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="e.g. $5,000 – $20,000" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">Required By (Timeline)</label>
                <input type="text" value={form.timeline} onChange={e => set("timeline", e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="e.g. Within 30 days" />
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          <div>
            <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">Additional Notes / Special Requirements</label>
            <textarea rows={4} value={form.notes} onChange={e => set("notes", e.target.value)}
              className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
              placeholder="Specify any certifications (IGI, GIA), fluorescence preferences, polish, symmetry requirements, or any other details..." />
          </div>

          {/* Disclaimer */}
          <div className="bg-emerald-900/20 border border-emerald-800/40 rounded-xl p-4 text-xs text-emerald-300/80 leading-relaxed">
            <strong className="text-emerald-300">🔒 Confidential Enquiry:</strong> Your requirements are shared only with our verified sourcing team. We will contact you at your registered email address within 24 business hours with matching inventory and pricing.
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-sm uppercase tracking-widest rounded-xl transition-all duration-200 shadow-lg shadow-emerald-900/50 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Submitting Enquiry...
              </>
            ) : (
              <>
                <FaGem /> Submit Diamond Enquiry
              </>
            )}
          </button>
        </motion.form>

        {/* Footer note */}
        <p className="text-center text-gray-600 text-xs mt-6">
          Questions? Contact us at{" "}
          <a href="mailto:contact@lgdhub.invalid" className="text-emerald-400 hover:underline">contact@lgdhub.invalid</a>
        </p>
      </div>
    </div>
  );
}
