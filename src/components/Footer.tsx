"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Category, SiteContent } from "@/types/catalog";

interface FooterProps {
  content: SiteContent;
  categories: Category[];
  onSelectCategory: (slug: string) => void;
}

export function Footer({ content, categories, onSelectCategory }: FooterProps) {
  return (
    <footer className="bg-[#20201E] text-[#F6F1E8] pt-16 pb-10 border-t border-[#F6F1E8]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F6F1E8]/12">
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
            <span className="inline-block rounded-full border border-[#D9F36A]/40 px-3.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#D9F36A]">
              Catalog Exhibition Only · No Online Sales
            </span>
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
            <nav className="flex flex-col gap-2 text-sm text-[#F6F1E8]/80" aria-label="Footer Navigation">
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

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F6F1E8]/55 font-mono">
          <p>© {new Date().getFullYear()} {content.brandName} · Digital Furniture Catalog</p>
          <p>View-Only Architecture · Built with Next.js, Motion, GSAP & Three.js</p>
        </div>
      </div>
    </footer>
  );
}
