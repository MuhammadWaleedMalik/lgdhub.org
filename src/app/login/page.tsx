"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FaLock, FaUser, FaSpinner } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setSubmitting(true);
    const result = await login(email, password);
    setSubmitting(false);
    if (result.success) {
      if (result.isAdmin) {
        router.push("/admin/dashboard");
      } else {
        router.push(redirect);
      }
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div>
        <label className="block text-xs font-black uppercase text-gray-500 tracking-wider mb-1.5">
          Email Address
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
            <FaUser />
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-3.5 py-2.5 text-[14px] font-semibold focus:outline-none focus:border-[#08543B] text-gray-700"
            placeholder="sales@yourcompany.com"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-black uppercase text-gray-500 tracking-wider mb-1.5">
          Password
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
            <FaLock />
          </span>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-3.5 py-2.5 text-[14px] font-semibold focus:outline-none focus:border-[#08543B] text-gray-700"
            placeholder="••••••••"
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-bold text-emerald-700">
        <label className="flex items-center gap-1.5 cursor-pointer select-none">
          <input type="checkbox" className="rounded text-[#08543B] focus:ring-[#08543B]" />
          <span>Remember me</span>
        </label>
        <a href="#" className="hover:underline">
          Forgot password?
        </a>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-[#08543B] hover:bg-[#06412e] text-white py-3 px-4 rounded-lg font-bold text-sm tracking-wide uppercase transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-60"
      >
        {submitting ? <FaSpinner className="animate-spin" /> : null}
        {submitting ? "Authenticating..." : "Authenticate"}
      </button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className="w-full min-h-[70vh] bg-gray-50 flex items-center justify-center py-12 px-4 select-none">
      <div className="max-w-md w-full bg-white border border-gray-200 p-8 rounded-2xl shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex flex-col select-none">
            <div className="flex items-center justify-center">
              <div className="bg-[#08543B] text-white font-extrabold text-xl px-2 py-0.5 rounded-sm tracking-tight leading-none">
                LGD
              </div>
              <div className="text-[#08543B] font-extrabold text-xl ml-1.5 tracking-wide leading-none uppercase">
                Hub
              </div>
            </div>
            <div className="text-[7.5px] font-black tracking-[0.24em] uppercase text-gray-500 mt-1.5 leading-none">
              Lab Grown Diamond Market
            </div>
          </Link>
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 pt-3">
            Trader Login Terminal
          </h2>
          <p className="text-xs text-gray-500 font-medium">
            Access B2B stocks and diamond bidding sheets.
          </p>
        </div>

        <Suspense fallback={<div className="h-40 animate-pulse bg-gray-100 rounded-xl" />}>
          <LoginForm />
        </Suspense>

        <div className="border-t border-gray-200 pt-4 text-center text-xs font-medium text-gray-500">
          <span>Not a verified member? </span>
          <Link href="/register" className="text-emerald-700 font-bold hover:underline">
            Register with us
          </Link>
        </div>
      </div>
    </div>
  );
}
