"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { SplitTextReveal } from "@/components/MotionPrimitives";
import { Product } from "@/types/catalog";

interface FeaturedCollectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

const EDITORIAL_THEMES = [
  { bg: "#455BFF", text: "#F6F1E8", badgeBg: "#D9F36A", badgeText: "#20201E" },
  { bg: "#FF7849", text: "#20201E", badgeBg: "#20201E", badgeText: "#F6F1E8" },
  { bg: "#C8B8FF", text: "#20201E", badgeBg: "#455BFF", badgeText: "#F6F1E8" },
  { bg: "#20201E", text: "#F6F1E8", badgeBg: "#D9F36A", badgeText: "#20201E" },
  { bg: "#B9C8AE", text: "#20201E", badgeBg: "#20201E", badgeText: "#F6F1E8" },
];

export function FeaturedCollection({
  products,
  onSelectProduct,
}: FeaturedCollectionProps) {
  const scrollStripRef = useRef<HTMLDivElement>(null);
  const featured = products.filter((p) => p.featured).slice(0, 6);
  const items = featured.length >= 3 ? featured : products.slice(0, 5);

  const scrollByCard = (dir: -1 | 1) => {
    if (!scrollStripRef.current) return;
    scrollStripRef.current.scrollBy({ left: dir * 420, behavior: "smooth" });
  };

  return (
    <section
      aria-label="Featured Editorial Collection"
      className="relative py-20 sm:py-28 bg-[#20201E] text-[#F6F1E8] overflow-hidden"
    >
      {/* Subtle geometric accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#455BFF]/20 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Editorial Magazine Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F6F1E8]/20 px-4 py-1 text-xs font-mono uppercase tracking-[0.2em] text-[#D9F36A] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Issue 04 · Featured Monograph
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[0.98]">
              <SplitTextReveal text="Curated Centerpieces" />{" "}
              <span className="font-serif italic font-normal text-[#C8B8FF]">
                in Motion
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll featured collection left"
              className="h-12 w-12 rounded-full border border-[#F6F1E8]/25 flex items-center justify-center hover:bg-[#D9F36A] hover:text-[#20201E] hover:border-[#D9F36A] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll featured collection right"
              className="h-12 w-12 rounded-full border border-[#F6F1E8]/25 flex items-center justify-center hover:bg-[#D9F36A] hover:text-[#20201E] hover:border-[#D9F36A] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Editorial Gallery Strip */}
        <div
          ref={scrollStripRef}
          className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((product, idx) => {
            const theme = EDITORIAL_THEMES[idx % EDITORIAL_THEMES.length];
            const isTall = idx % 2 === 0;

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                data-cursor="VIEW"
                onClick={() => onSelectProduct(product)}
                style={{ backgroundColor: theme.bg, color: theme.text }}
                className={`snap-start shrink-0 rounded-[36px] p-5 sm:p-7 flex flex-col justify-between cursor-pointer group transition-transform duration-500 hover:-translate-y-1.5 ${
                  isTall
                    ? "w-[85vw] sm:w-[440px] lg:w-[480px]"
                    : "w-[85vw] sm:w-[390px] lg:w-[420px]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span
                      style={{
                        backgroundColor: theme.badgeBg,
                        color: theme.badgeText,
                      }}
                      className="rounded-full px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider"
                    >
                      {product.categoryName}
                    </span>
                    <span className="font-display text-3xl font-extrabold opacity-40">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Masked Editorial Photography */}
                  <div
                    className={`relative w-full overflow-hidden mb-6 border border-black/15 ${
                      isTall
                        ? "h-72 sm:h-80 rounded-t-[140px] rounded-b-[24px]"
                        : "h-64 sm:h-72 rounded-[28px]"
                    }`}
                  >
                    <Image
                      src={product.images[0] || "/images/sofa-sunlit-cream.jpg"}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 85vw, 480px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm opacity-85 line-clamp-2 mb-5">
                    {product.shortDescription}
                  </p>

                  <div className="flex items-center justify-between border-t border-current/15 pt-4">
                    <span className="font-mono text-xs opacity-80">
                      {product.dimensions}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold group-hover:translate-x-1 transition-transform">
                      Inspect Piece
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
