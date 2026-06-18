"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaCheck, FaTimes, FaGem, FaCrown, FaBolt, FaRocket } from "react-icons/fa";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

const plans = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Perfect for newcomers",
    icon: <FaBolt className="text-2xl" />,
    monthlyPrice: 49,
    annualPrice: 39,
    color: "from-slate-700 to-slate-800",
    accentColor: "text-blue-400",
    borderColor: "border-slate-600",
    featured: false,
    features: [
      { text: "Access to LGD marketplace listings", included: true },
      { text: "Up to 50 diamond listings/month", included: true },
      { text: "Basic search & filter tools", included: true },
      { text: "Verified trader badge", included: true },
      { text: "Email support (48hr response)", included: true },
      { text: "Diamond enquiry form access", included: true },
      { text: "Advanced analytics dashboard", included: false },
      { text: "Priority bid matching", included: false },
      { text: "Dedicated account manager", included: false },
      { text: "API access", included: false },
      { text: "Custom bid sheets", included: false },
    ],
  },
  {
    id: "standard",
    name: "Standard",
    tagline: "For growing B2B traders",
    icon: <FaGem className="text-2xl" />,
    monthlyPrice: 149,
    annualPrice: 119,
    color: "from-emerald-800 to-[#08543B]",
    accentColor: "text-emerald-300",
    borderColor: "border-emerald-500",
    featured: true,
    features: [
      { text: "Access to LGD marketplace listings", included: true },
      { text: "Up to 500 diamond listings/month", included: true },
      { text: "Advanced search & filter tools", included: true },
      { text: "Verified trader badge", included: true },
      { text: "Priority email support (12hr response)", included: true },
      { text: "Diamond enquiry form access", included: true },
      { text: "Advanced analytics dashboard", included: true },
      { text: "Priority bid matching", included: true },
      { text: "Dedicated account manager", included: false },
      { text: "API access", included: false },
      { text: "Custom bid sheets", included: false },
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "For enterprise-level operations",
    icon: <FaCrown className="text-2xl" />,
    monthlyPrice: 399,
    annualPrice: 319,
    color: "from-yellow-900 to-amber-900",
    accentColor: "text-yellow-400",
    borderColor: "border-yellow-500",
    featured: false,
    features: [
      { text: "Unlimited marketplace listings", included: true },
      { text: "Unlimited diamond listings/month", included: true },
      { text: "Advanced search & filter tools", included: true },
      { text: "Verified trader badge + Premium seal", included: true },
      { text: "24/7 dedicated phone + email support", included: true },
      { text: "Diamond enquiry form access", included: true },
      { text: "Advanced analytics dashboard", included: true },
      { text: "Priority bid matching", included: true },
      { text: "Dedicated account manager", included: true },
      { text: "Full API access", included: true },
      { text: "Custom bid sheets & reports", included: true },
    ],
  },
];

const faqs = [
  { q: "Can I upgrade or downgrade my plan?", a: "Yes, you can change your plan at any time. Upgrades take effect immediately; downgrades apply at the next billing cycle." },
  { q: "Is there a free trial?", a: "All new members receive a 14-day free trial on the Standard plan, no credit card required." },
  { q: "What payment methods do you accept?", a: "We accept all major credit cards, bank transfers, and wire payments for enterprise clients." },
  { q: "Are prices in USD?", a: "Yes. All prices are listed in US Dollars. Currency conversion is applied at checkout for international buyers." },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
      {/* Hero */}
      <section
        className="relative w-full py-24 px-4 text-center overflow-hidden"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(8,84,59,0.45) 0%, transparent 70%), #0a0a0a" }}
      >
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative z-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6">
            <FaRocket /> Transparent Pricing
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
            Simple, Honest{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Pricing</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            Choose the plan that fits your diamond trading operation. Scale freely — no hidden fees, no commission.
          </p>
          <div className="inline-flex items-center gap-4 bg-white/5 border border-white/10 rounded-full px-2 py-1.5">
            <button onClick={() => setAnnual(false)} className={`px-5 py-1.5 rounded-full text-sm font-bold transition-all duration-200 cursor-pointer ${!annual ? "bg-emerald-600 text-white shadow" : "text-gray-400 hover:text-white"}`}>
              Monthly
            </button>
            <button onClick={() => setAnnual(true)} className={`px-5 py-1.5 rounded-full text-sm font-bold transition-all duration-200 cursor-pointer ${annual ? "bg-emerald-600 text-white shadow" : "text-gray-400 hover:text-white"}`}>
              Annual <span className="ml-2 text-[10px] font-black bg-yellow-400 text-yellow-900 px-1.5 py-0.5 rounded-full">-20%</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-6xl mx-auto px-4 pb-20 -mt-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, index) => (
            <motion.div key={plan.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col rounded-2xl border ${plan.borderColor} ${plan.featured ? "shadow-2xl shadow-emerald-900/40 scale-105 z-10" : "shadow-lg shadow-black/40"} overflow-hidden`}>
              {plan.featured && <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-400" />}
              <div className={`bg-gradient-to-br ${plan.color} p-7`}>
                {plan.featured && (
                  <div className="mb-3">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-400/25 text-emerald-300 text-[11px] font-black uppercase tracking-widest border border-emerald-400/30">
                      ⭐ Most Popular
                    </span>
                  </div>
                )}
                <div className={`${plan.accentColor} mb-3`}>{plan.icon}</div>
                <h2 className="text-2xl font-extrabold text-white mb-0.5">{plan.name}</h2>
                <p className="text-sm text-gray-300 mb-5">{plan.tagline}</p>
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-black text-white">${annual ? plan.annualPrice : plan.monthlyPrice}</span>
                  <span className="text-gray-400 text-sm mb-1">/mo</span>
                </div>
                {annual && <p className="text-xs text-emerald-400 font-semibold mt-1">Billed annually — saves ${(plan.monthlyPrice - plan.annualPrice) * 12}/yr</p>}
              </div>
              <div className="flex-1 bg-[#111] p-6 space-y-3">
                {plan.features.map((f, fi) => (
                  <div key={fi} className="flex items-start gap-3">
                    {f.included ? <FaCheck className="text-emerald-400 mt-0.5 shrink-0 text-sm" /> : <FaTimes className="text-gray-600 mt-0.5 shrink-0 text-sm" />}
                    <span className={`text-sm font-medium ${f.included ? "text-gray-200" : "text-gray-600"}`}>{f.text}</span>
                  </div>
                ))}
              </div>
              <div className="bg-[#111] px-6 pb-6">
                <button
                  onClick={() => {
                    if (!isLoggedIn) {
                      router.push('/login?redirect=/pricing');
                      return;
                    }
                    const price = annual ? plan.annualPrice : plan.monthlyPrice;
                    router.push(`/checkout?plan=${plan.id}&billing=${annual ? 'annual' : 'monthly'}&price=${price}`);
                  }}
                  className={`block w-full text-center py-3 rounded-xl font-bold text-sm tracking-wide uppercase transition-all duration-200 cursor-pointer ${plan.featured ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-400 hover:to-teal-400 shadow-lg shadow-emerald-900/40" : "bg-white/10 text-white border border-white/20 hover:bg-white/20"}`}
                >
                  Get Started — {plan.name}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        {/* Enterprise Banner */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-10 rounded-2xl border border-white/10 bg-gradient-to-r from-[#0f1f18] to-[#0a1a12] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">Need a custom enterprise solution?</h3>
            <p className="text-gray-400 text-sm">For large-scale diamond operations, custom volume pricing, and dedicated infrastructure — let&apos;s talk.</p>
          </div>
          <Link href="/contactus" className="shrink-0 px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm uppercase tracking-wide transition-colors duration-200 shadow-lg">
            Contact Sales
          </Link>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 pb-24">
        <h2 className="text-2xl font-extrabold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-white/10 rounded-xl bg-white/5 overflow-hidden cursor-pointer" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
              <div className="flex items-center justify-between px-6 py-4">
                <span className="font-semibold text-white text-sm">{faq.q}</span>
                <span className={`text-emerald-400 text-lg transition-transform duration-200 ${openFaq === i ? "rotate-45" : ""}`}>+</span>
              </div>
              {openFaq === i && <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/10 pt-4">{faq.a}</div>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
