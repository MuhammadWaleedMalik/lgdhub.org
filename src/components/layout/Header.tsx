"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaEnvelope, FaAndroid, FaApple, FaBars, FaTimes, FaGem, FaUser, FaSignOutAlt, FaTachometerAlt } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isLoggedIn, user, isAdmin, logout } = useAuth();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/aboutus", label: "About Us" },
    { href: "/diamond-4c", label: "Diamond 4'C" },
    { href: "/process", label: "Process" },
    { href: "/lgd", label: "LGD" },
    { href: "/pricing", label: "Pricing" },
    { href: "/blog", label: "Blog" },
    { href: "/contactus", label: "Contact Us" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="w-full z-50 flex flex-col font-sans select-none">
      {/* Top bar */}
      <div className="w-full bg-[#053d2b] text-white py-2 text-xs md:text-[13px] border-b border-[#043324]/50">
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
          <a
            href="mailto:contact@lgdhub.invalid"
            className="flex items-center gap-2 hover:text-emerald-300 transition-colors font-medium"
          >
            <FaEnvelope className="text-[13px]" />
            <span>contact@lgdhub.invalid</span>
          </a>
          <div className="flex items-center gap-4 text-gray-200">
            <Link href="/api-docs" className="hover:text-white transition-colors font-medium">
              Developer API
            </Link>
            <span className="text-[#08543B] font-bold">|</span>
            <div className="flex items-center gap-2 font-medium">
              <FaAndroid className="text-[15px]" />
              <FaApple className="text-[15px]" />
              <span>Download the app</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="w-full bg-[#08543B] text-white py-3.5 shadow-md">
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
          {/* Left: Logo */}
          <Link href="/" className="flex flex-col group select-none">
            <div className="flex items-center">
              <div className="bg-white text-[#08543B] font-extrabold text-2xl px-2 py-0.5 rounded-sm tracking-tight leading-none">
                LGD
              </div>
              <div className="text-white font-extrabold text-2xl ml-1.5 tracking-wide leading-none uppercase">
                Hub
              </div>
              <div className="flex flex-col text-[7px] leading-none uppercase font-bold text-gray-300 tracking-tighter ml-1.5 justify-center border-l border-gray-400/30 pl-1.5">
                <span>.</span>
                <span>c</span>
                <span>o</span>
                <span>m</span>
              </div>
            </div>
            <div className="text-[8px] font-black tracking-[0.24em] uppercase text-gray-200 mt-1.5 leading-none">
              Lab Grown Diamond Market
            </div>
          </Link>

          {/* Middle: Navigation Links */}
          <div className="hidden lg:flex items-center gap-x-5 xl:gap-x-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[14px] xl:text-[15px] font-semibold transition-colors duration-200 py-1 border-b-2 whitespace-nowrap ${
                  isActive(link.href)
                    ? "border-white text-white"
                    : "border-transparent text-gray-100 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/diamond-enquiry"
              className={`text-[14px] xl:text-[15px] font-semibold transition-colors duration-200 py-1 border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
                pathname === "/diamond-enquiry"
                  ? "border-white text-white"
                  : "border-transparent text-emerald-200 hover:text-white"
              }`}
            >
              <FaGem className="text-[11px]" /> Enquiry
            </Link>
          </div>

          {/* Right: Auth Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {isLoggedIn ? (
              <>
                {isAdmin && (
                  <Link
                    href="/admin/dashboard"
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-emerald-600/30 border border-emerald-400/40 px-4 text-sm font-bold text-emerald-200 transition-all hover:bg-emerald-600/50"
                  >
                    <FaTachometerAlt className="text-xs" /> Dashboard
                  </Link>
                )}
                <div className="flex items-center gap-2 text-xs text-gray-200 font-medium">
                  <FaUser className="text-emerald-300" />
                  <span className="max-w-[120px] truncate">{user?.name || user?.email}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-white/60 px-4 text-sm font-bold text-white transition-all hover:bg-white hover:text-[#08543B] cursor-pointer"
                >
                  <FaSignOutAlt className="text-xs" /> Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="inline-flex h-9 items-center justify-center rounded-full border border-white px-5 text-sm font-bold text-white transition-all hover:bg-white hover:text-[#08543B]"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="inline-flex h-9 items-center justify-center rounded-full bg-white text-[#08543B] px-5 text-sm font-bold transition-all hover:bg-emerald-100"
                >
                  Register With Us
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-white hover:text-emerald-300 transition-colors focus:outline-none"
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <FaTimes className="h-6 w-6" /> : <FaBars className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden w-full bg-[#08543B] border-t border-[#053d2b] shadow-inner overflow-hidden absolute top-[102px] left-0 z-40"
          >
            <div className="px-5 py-6 space-y-4 text-white">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-[15px] font-bold hover:text-emerald-300 py-1 border-b border-[#053d2b]"
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/diamond-enquiry" className="flex items-center gap-2 text-[15px] font-bold hover:text-emerald-300 py-1 border-b border-[#053d2b] text-emerald-200">
                <FaGem className="text-[12px]" /> Diamond Enquiry
              </Link>

              <div className="pt-4 flex flex-col gap-3">
                {isLoggedIn ? (
                  <>
                    <div className="text-xs text-gray-300 font-medium text-center py-1">
                      Signed in as: <span className="text-emerald-300 font-bold">{user?.name || user?.email}</span>
                    </div>
                    {isAdmin && (
                      <Link href="/admin/dashboard" className="w-full inline-flex h-11 items-center justify-center gap-2 rounded-full bg-emerald-600/30 border border-emerald-400/40 text-sm font-bold text-emerald-200">
                        <FaTachometerAlt /> Dashboard
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="w-full inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white text-sm font-bold text-white transition-all hover:bg-white hover:text-[#08543B] cursor-pointer"
                    >
                      <FaSignOutAlt /> Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="w-full inline-flex h-11 items-center justify-center rounded-full border border-white text-sm font-bold text-white transition-all hover:bg-white hover:text-[#08543B]">
                      Login
                    </Link>
                    <Link href="/register" className="w-full inline-flex h-11 items-center justify-center rounded-full bg-white text-[#08543B] text-sm font-bold transition-all hover:bg-emerald-100">
                      Register With Us
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
