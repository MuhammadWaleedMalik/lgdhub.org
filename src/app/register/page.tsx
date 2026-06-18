"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaUserPlus, FaEnvelope, FaLock, FaUser, FaFileAlt, FaBriefcase, FaSpinner, FaCalendarAlt } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    fullName: "",
    description: "",
    experience: "",
    age: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const { signup } = useAuth();
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!formData.name || !formData.email || !formData.password) {
      setError("Name, email and password are required.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setSubmitting(true);
    const success = await signup({
      ...formData,
      age: formData.age ? parseInt(formData.age) : 0,
    });
    setSubmitting(false);
    if (success) {
      router.push("/");
    }
  };

  return (
    <div className="w-full min-h-[80vh] bg-gray-50 flex items-center justify-center py-12 px-4 select-none">
      <div className="max-w-xl w-full bg-white border border-gray-200 p-8 rounded-2xl shadow-sm space-y-6">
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
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 pt-3">Create Your Account</h2>
          <p className="text-xs text-gray-500 font-medium">Join the premier B2B diamond trading platform.</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black uppercase text-gray-500 tracking-wider mb-1.5">Username *</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400"><FaUser /></span>
                <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-3.5 py-2.5 text-[14px] font-semibold focus:outline-none focus:border-[#08543B] text-gray-700"
                  placeholder="johndoe" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-black uppercase text-gray-500 tracking-wider mb-1.5">Full Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400"><FaUserPlus /></span>
                <input type="text" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-3.5 py-2.5 text-[14px] font-semibold focus:outline-none focus:border-[#08543B] text-gray-700"
                  placeholder="John Doe" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black uppercase text-gray-500 tracking-wider mb-1.5">Email Address *</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400"><FaEnvelope /></span>
                <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-3.5 py-2.5 text-[14px] font-semibold focus:outline-none focus:border-[#08543B] text-gray-700"
                  placeholder="john@company.com" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-black uppercase text-gray-500 tracking-wider mb-1.5">Age</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400"><FaCalendarAlt /></span>
                <input type="number" min="18" max="100" value={formData.age} onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-3.5 py-2.5 text-[14px] font-semibold focus:outline-none focus:border-[#08543B] text-gray-700"
                  placeholder="25" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black uppercase text-gray-500 tracking-wider mb-1.5">Experience</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400"><FaBriefcase /></span>
                <input type="text" value={formData.experience} onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-3.5 py-2.5 text-[14px] font-semibold focus:outline-none focus:border-[#08543B] text-gray-700"
                  placeholder="5 years in diamond trade" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-black uppercase text-gray-500 tracking-wider mb-1.5">Password *</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400"><FaLock /></span>
                <input type="password" required value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-3.5 py-2.5 text-[14px] font-semibold focus:outline-none focus:border-[#08543B] text-gray-700"
                  placeholder="••••••••" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-black uppercase text-gray-500 tracking-wider mb-1.5">Description</label>
            <div className="relative">
              <span className="absolute top-3 left-0 pl-3.5 flex items-center text-gray-400"><FaFileAlt /></span>
              <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-3.5 py-2.5 text-[14px] font-semibold focus:outline-none focus:border-[#08543B] text-gray-700 min-h-[80px] resize-none"
                placeholder="Tell us about your business..." />
            </div>
          </div>

          <div className="text-xs font-medium text-gray-500 leading-relaxed">
            By submitting, you agree to our <Link href="/terms" className="text-emerald-700 font-bold hover:underline">Terms of Service</Link> and <Link href="/privacy-policy" className="text-emerald-700 font-bold hover:underline">Privacy Policy</Link>.
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#08543B] hover:bg-[#06412e] text-white py-3 px-4 rounded-lg font-bold text-sm tracking-wide uppercase transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-60"
          >
            {submitting ? <FaSpinner className="animate-spin" /> : null}
            {submitting ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="border-t border-gray-200 pt-4 text-center text-xs font-medium text-gray-500">
          <span>Already have an account? </span>
          <Link href="/login" className="text-emerald-700 font-bold hover:underline">Trader Login</Link>
        </div>
      </div>
    </div>
  );
}
