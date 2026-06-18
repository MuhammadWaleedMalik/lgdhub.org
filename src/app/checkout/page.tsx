"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FaCreditCard, FaUser, FaCalendarAlt, FaLock, FaSpinner, FaCheck, FaGem, FaBolt, FaCrown } from "react-icons/fa";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";
import Link from "next/link";

const planDetails: Record<string, { name: string; icon: React.ComponentType<{ className?: string }>; color: string }> = {
  basic: { name: "Basic", icon: FaBolt, color: "from-slate-700 to-slate-800" },
  standard: { name: "Standard", icon: FaGem, color: "from-emerald-800 to-[#08543B]" },
  premium: { name: "Premium", icon: FaCrown, color: "from-yellow-900 to-amber-900" },
};

function CheckoutForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { isLoggedIn, token, loading } = useAuth();

  const plan = searchParams.get("plan") || "basic";
  const billing = searchParams.get("billing") || "monthly";
  const price = searchParams.get("price") || "49";

  const details = planDetails[plan] || planDetails.basic;
  const IconComponent = details.icon;

  const [cardHolder, setCardHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!loading && !isLoggedIn) {
    router.push("/login?redirect=/pricing");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardHolder || !cardNumber || !cardExpiry || !cardCvv) {
      toast.error("Please fill in all card details");
      return;
    }
    if (cardNumber.replace(/\s/g, "").length < 16) {
      toast.error("Please enter a valid card number");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/packages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          planName: plan,
          billing,
          price: parseInt(price),
          cardHolder,
          cardNumber: cardNumber.replace(/\s/g, ""),
          cardExpiry,
        }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`Successfully subscribed to ${details.name} plan!`);
        router.push("/");
      } else {
        toast.error(data.error || "Checkout failed");
      }
    } catch {
      toast.error("Network error. Please try again.");
    }
    setSubmitting(false);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/.{1,4}/g);
    return matches ? matches.join(" ") : v;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
      <section
        className="relative w-full py-16 px-4 overflow-hidden"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(8,84,59,0.35) 0%, transparent 70%), #0a0a0a" }}
      >
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <Link href="/pricing" className="text-emerald-400 text-sm font-bold hover:underline mb-6 inline-block">← Back to Pricing</Link>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">Checkout</h1>
          <p className="text-gray-400 text-sm mb-10">Complete your subscription to start trading diamonds.</p>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {/* Order Summary */}
            <div className="md:col-span-2">
              <div className={`rounded-2xl bg-gradient-to-br ${details.color} p-6 border border-white/10`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <IconComponent className="text-lg text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{details.name} Plan</h3>
                    <p className="text-xs text-gray-300 capitalize">{billing} billing</p>
                  </div>
                </div>
                <div className="border-t border-white/10 pt-4 mt-4">
                  <div className="flex justify-between items-end">
                    <span className="text-gray-300 text-sm">Amount</span>
                    <div>
                      <span className="text-3xl font-black text-white">${price}</span>
                      <span className="text-gray-400 text-sm">/mo</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <FaCheck className="text-emerald-400" /> Instant activation
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <FaCheck className="text-emerald-400" /> Cancel anytime
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <FaCheck className="text-emerald-400" /> 14-day money back guarantee
                  </div>
                </div>
              </div>
              <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="text-[11px] text-gray-500 font-medium leading-relaxed">
                  🔒 <span className="text-gray-400">Test Mode</span> — This is a demo checkout. No real charges will be made. Use any test card number (e.g., 4242 4242 4242 4242).
                </p>
              </div>
            </div>

            {/* Payment Form */}
            <div className="md:col-span-3">
              <form onSubmit={handleSubmit} className="bg-[#111] rounded-2xl border border-white/10 p-6 space-y-5">
                <h2 className="text-lg font-bold text-white mb-1">Payment Details</h2>
                <p className="text-xs text-gray-500 mb-4">Enter your card information below.</p>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-1.5">Cardholder Name</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500"><FaUser /></span>
                    <input type="text" required value={cardHolder} onChange={(e) => setCardHolder(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm font-semibold focus:outline-none focus:border-emerald-500 text-white placeholder:text-gray-600"
                      placeholder="John Doe" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-1.5">Card Number</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500"><FaCreditCard /></span>
                    <input type="text" required maxLength={19} value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm font-semibold focus:outline-none focus:border-emerald-500 text-white placeholder:text-gray-600 tracking-widest"
                      placeholder="4242 4242 4242 4242" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-1.5">Expiry Date</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500"><FaCalendarAlt /></span>
                      <input type="text" required maxLength={5} value={cardExpiry}
                        onChange={(e) => {
                          let v = e.target.value.replace(/[^0-9]/g, "");
                          if (v.length >= 2) v = v.substring(0, 2) + "/" + v.substring(2);
                          setCardExpiry(v);
                        }}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm font-semibold focus:outline-none focus:border-emerald-500 text-white placeholder:text-gray-600"
                        placeholder="MM/YY" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-1.5">CVV</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500"><FaLock /></span>
                      <input type="text" required maxLength={4} value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, ""))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm font-semibold focus:outline-none focus:border-emerald-500 text-white placeholder:text-gray-600"
                        placeholder="•••" />
                    </div>
                  </div>
                </div>

                <button type="submit" disabled={submitting}
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white py-3.5 rounded-xl font-bold text-sm tracking-wide uppercase transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-900/40 disabled:opacity-60 mt-2">
                  {submitting ? <FaSpinner className="animate-spin" /> : <FaLock className="text-xs" />}
                  {submitting ? "Processing..." : `Pay $${price}/mo — Subscribe`}
                </button>

                <p className="text-[11px] text-gray-600 text-center">Your payment is encrypted and secure.</p>
              </form>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">Loading...</div>}>
      <CheckoutForm />
    </Suspense>
  );
}
