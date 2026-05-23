"use client";

import { useState, useEffect } from "react";
import WhatsAppButton from "./WhatsAppButton";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Pricing", href: "#pricing" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "About", href: "#trust" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-rose-100/50 shadow-lg shadow-stone-200/20"
          : "bg-gradient-to-b from-white/50 to-transparent backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Elegant Logo */}
          <a href="#" className="group flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-rose-400 via-amber-400 to-rose-500 blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center shadow-sm">
                <span className="text-white text-sm font-serif font-semibold tracking-wide">
                  G
                </span>
              </div>
            </div>
            <span className="font-serif text-2xl font-light tracking-wide text-stone-800 group-hover:text-rose-700 transition-colors duration-300">
              GlowUp
              <span className="text-rose-500">.</span>
            </span>
          </a>

          {/* Desktop Navigation - Refined */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-light tracking-wide text-stone-600 hover:text-rose-600 transition-all duration-300 group"
              >
                {link.label}
                <span className="absolute bottom-[-4px] left-0 w-0 h-px bg-gradient-to-r from-rose-400 to-amber-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA - Refined */}
          <div className="hidden md:block">
            <WhatsAppButton size="sm" label="Book Experience" />
          </div>

          {/* Elegant Mobile Menu Button */}
          <button
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-rose-50 transition-all duration-300 group"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="relative w-5 h-5">
              <span
                className={`absolute left-0 h-px bg-stone-600 group-hover:bg-rose-500 transition-all duration-300 ${
                  menuOpen ? "top-1/2 rotate-45" : "top-0"
                }`}
                style={{ width: "100%" }}
              />
              <span
                className={`absolute left-0 top-1/2 h-px bg-stone-600 group-hover:bg-rose-500 transition-all duration-300 ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
                style={{ width: "100%" }}
              />
              <span
                className={`absolute left-0 h-px bg-stone-600 group-hover:bg-rose-500 transition-all duration-300 ${
                  menuOpen ? "top-1/2 -rotate-45" : "top-full"
                }`}
                style={{ width: "100%" }}
              />
            </div>
          </button>
        </div>

        {/* Refined Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-out ${
            menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="pt-4 pb-6 border-t border-rose-100/50">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 text-base font-light tracking-wide text-stone-600 hover:text-rose-600 hover:bg-rose-50/50 rounded-xl transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 px-4">
                <WhatsAppButton size="sm" label="Book Experience" className="w-full justify-center" />
              </div>
            </nav>

            {/* Decorative element */}
            <div className="mt-6 pt-4 flex justify-center gap-2">
              <div className="w-1 h-1 rounded-full bg-rose-300/50" />
              <div className="w-1 h-1 rounded-full bg-amber-300/50" />
              <div className="w-1 h-1 rounded-full bg-rose-300/50" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}