"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUp, ArrowUpRight, Sparkles } from "lucide-react";
import { Category, SiteContent } from "@/types/catalog";

interface FooterProps {
  content: SiteContent;
  categories: Category[];
  onSelectCategory: (slug: string) => void;
}

export function Footer({ content, categories, onSelectCategory }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  // Parallax lift & subtle scale as the main stage curtain rises
  const contentY = useTransform(scrollYProgress, [0, 1], [56, 0]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.25, 0.75, 1]);
  const wordmarkY = useTransform(scrollYProgress, [0.15, 1], ["42%", "0%"]);
  const curtainBarScaleX = useTransform(scrollYProgress, [0, 0.85], [0, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative md:sticky md:bottom-0 z-0 bg-[#20201E] text-[#F6F1E8] pt-14 sm:pt-16 pb-8 overflow-hidden"
    >
      {/* Chromatic Curtain Reveal Top Accent Ribbon */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { scaleX: curtainBarScaleX }}
        className="h-1 w-full origin-left bg-gradient-to-r from-[#D9F36A] via-[#FF7849] to-[#C8B8FF] mb-12"
      />

      {/* Soft ambient corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[#455BFF]/15 blur-3xl"
      />

      <motion.div
        style={
          prefersReduced
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        initial={
          prefersReduced
            ? false
            : { clipPath: "inset(14% 0% 0% 0%)" }
        }
        whileInView={
          prefersReduced
            ? undefined
            : { clipPath: "inset(0% 0% 0% 0%)" }
        }
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#F6F1E8]/12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="h-8 w-8 rounded-full bg-[#D9F36A] text-[#20201E] flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="font-display text-lg font-bold tracking-[0.14em] uppercase">
                {content.brandName}
              </span>
            </div>
            <p className="text-sm text-[#F6F1E8]/70 max-w-sm leading-relaxed">
              A view-only digital furniture showroom celebrating sculptural silhouettes,
              tactile natural materials, and Neo-Playful Luxury spatial composition.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-block rounded-full border border-[#D9F36A]/40 px-3.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#D9F36A]">
                Catalog Exhibition Only · No Online Sales
              </span>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F1E8]/10 px-3.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#F6F1E8] hover:bg-[#D9F36A] hover:text-[#20201E] transition-colors cursor-pointer"
              >
                Back To Top
                <ArrowUp className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#F6F1E8]/50 mb-4">
              Disciplines
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.slug)}
                  className="text-left text-sm text-[#F6F1E8]/80 hover:text-[#D9F36A] transition-colors cursor-pointer"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#F6F1E8]/50 mb-4">
              Showroom Navigation
            </p>
            <nav
              className="flex flex-col gap-2 text-sm text-[#F6F1E8]/80"
              aria-label="Footer Navigation"
            >
              <a href="#home" className="hover:text-[#D9F36A] transition-colors">
                Home
              </a>
              <a href="#collection" className="hover:text-[#D9F36A] transition-colors">
                Collection Catalog
              </a>
              <a href="#categories" className="hover:text-[#D9F36A] transition-colors">
                Categories
              </a>
              <a href="#story" className="hover:text-[#D9F36A] transition-colors">
                Our Story & Materials
              </a>
              <a href="#contact" className="hover:text-[#D9F36A] transition-colors">
                Contact & Inquiries
              </a>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 text-[#C8B8FF] hover:text-[#D9F36A] transition-colors pt-1"
              >
                Studio Admin Dashboard
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </nav>
          </div>
        </div>

        {/* Masked Oversized Brand Wordmark Curtain Reveal */}
        <div className="overflow-hidden pt-6 pb-4 select-none">
          <motion.p
            style={prefersReduced ? undefined : { y: wordmarkY }}
            className="font-display text-[13vw] sm:text-[10.5vw] lg:text-[7.5rem] font-extrabold leading-[0.86] tracking-[-0.04em] text-[#F6F1E8]/10 text-center uppercase whitespace-nowrap"
          >
            {content.brandName}
          </motion.p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F6F1E8]/55 font-mono border-t border-[#F6F1E8]/10">
          <p>
            © {new Date().getFullYear()} {content.brandName} · Digital Furniture Catalog
          </p>
          <p>View-Only Architecture · Built with Next.js, Motion, GSAP & Three.js</p>
        </div>
      </motion.div>
    </footer>
  );
}
