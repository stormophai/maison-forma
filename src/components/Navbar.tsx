"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Search, Sparkles, X } from "lucide-react";

interface NavbarProps {
  brandName: string;
  onOpenSearch: () => void;
  activeSection?: string;
}

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "collection", label: "Collection", href: "#collection" },
  { id: "categories", label: "Categories", href: "#categories" },
  { id: "story", label: "Our Story", href: "#story" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar({ brandName, onOpenSearch, activeSection: externalActive }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = ["home", "collection", "categories", "story", "contact"];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            setActive(sections[i]);
            break;
          }
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentActive = externalActive || active;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 pt-4 pointer-events-none">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Primary Navigation"
          className={`pointer-events-auto mx-auto max-w-7xl rounded-full transition-all duration-500 flex items-center justify-between px-4 sm:px-6 py-2.5 ${
            scrolled
              ? "bg-[#20201E]/95 text-[#F6F1E8] shadow-[0_18px_45px_rgba(32,32,30,0.18)] border border-[#F6F1E8]/10 backdrop-blur-md"
              : "bg-transparent text-[#20201E]"
          }`}
        >
          {/* Brand Mark */}
          <Link
            href="#home"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <span
              className={`h-8 w-8 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 ${
                scrolled ? "bg-[#D9F36A] text-[#20201E]" : "bg-[#20201E] text-[#F6F1E8]"
              }`}
            >
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="font-display text-sm sm:text-base font-bold tracking-[0.12em] uppercase">
              {brandName}
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentActive === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setActive(item.id)}
                  className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
                    isActive
                      ? scrolled
                        ? "text-[#20201E]"
                        : "text-[#F6F1E8]"
                      : scrolled
                        ? "text-[#F6F1E8]/80 hover:text-[#F6F1E8]"
                        : "text-[#20201E]/75 hover:text-[#20201E]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className={`absolute inset-0 rounded-full -z-10 ${
                        scrolled ? "bg-[#D9F36A]" : "bg-[#20201E]"
                      }`}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Search & Studio Admin Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search furniture catalog"
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                scrolled
                  ? "bg-[#F6F1E8]/12 text-[#F6F1E8] hover:bg-[#455BFF]"
                  : "bg-[#20201E]/8 text-[#20201E] hover:bg-[#20201E] hover:text-[#F6F1E8]"
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <Link
              href="/admin"
              className={`hidden md:inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider transition-all ${
                scrolled
                  ? "border border-[#F6F1E8]/20 text-[#F6F1E8]/80 hover:bg-[#F6F1E8] hover:text-[#20201E]"
                  : "border border-[#20201E]/20 text-[#20201E]/80 hover:bg-[#455BFF] hover:border-[#455BFF] hover:text-[#F6F1E8]"
              }`}
            >
              Studio
              <ArrowUpRight className="w-3 h-3" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open mobile menu"
              className={`lg:hidden p-2 rounded-full transition-colors cursor-pointer ${
                scrolled
                  ? "bg-[#F6F1E8]/12 text-[#F6F1E8]"
                  : "bg-[#20201E]/10 text-[#20201E]"
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-[#20201E] text-[#F6F1E8] flex flex-col justify-between p-6 sm:p-10"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold tracking-[0.14em] uppercase text-[#D9F36A]">
                {brandName}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close mobile menu"
                className="h-11 w-11 rounded-full bg-[#F6F1E8]/10 flex items-center justify-center text-[#F6F1E8] hover:bg-[#FF7849] hover:text-[#20201E] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-3 my-auto" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActive(item.id);
                    setMobileOpen(false);
                  }}
                  initial={{ x: -32, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.08 + idx * 0.06, duration: 0.45 }}
                  className="font-display text-4xl sm:text-5xl font-bold tracking-tight hover:text-[#D9F36A] transition-colors flex items-baseline gap-4"
                >
                  <span className="font-mono text-xs text-[#C8B8FF]">
                    0{idx + 1}
                  </span>
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F6F1E8]/15 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSearch();
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#455BFF] px-5 py-2.5 text-sm font-semibold text-[#F6F1E8]"
              >
                <Search className="w-4 h-4" />
                Search Catalog
              </button>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F1E8]/25 px-5 py-2.5 text-sm font-mono uppercase tracking-wider text-[#F6F1E8]"
              >
                Admin Studio
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
