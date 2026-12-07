"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SplitTextReveal } from "@/components/MotionPrimitives";
import { Category } from "@/types/catalog";

interface ExploreCategoriesProps {
  categories: Category[];
  activeCategory: string;
  productCounts: Record<string, number>;
  onSelectCategory: (slug: string) => void;
}

export function ExploreCategories({
  categories,
  activeCategory,
  productCounts,
  onSelectCategory,
}: ExploreCategoriesProps) {
  return (
    <section
      id="categories"
      className="py-20 sm:py-28 bg-[#F6F1E8] editorial-grain relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#455BFF] font-bold mb-3">
              08 Spatial Disciplines
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#20201E]">
              <SplitTextReveal text="Explore By" />{" "}
              <span className="font-serif italic font-normal text-[#FF7849]">
                Category
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#20201E]/75">
            Select any architectural room discipline below to filter the live digital
            catalog and inspect materials, dimensions, and colorways.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat, idx) => {
            const isSelected = activeCategory === cat.slug;
            const count = productCounts[cat.slug] ?? 0;
            const isArch = idx % 3 === 0;

            return (
              <motion.button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.slug)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                data-cursor="FILTER"
                style={{
                  backgroundColor: cat.accentColor,
                  color: cat.textColor,
                }}
                className={`group relative text-left rounded-[30px] p-5 flex flex-col justify-between overflow-hidden border-2 transition-all cursor-pointer min-h-[320px] ${
                  isSelected
                    ? "border-[#20201E] ring-4 ring-[#20201E]/20"
                    : "border-[#20201E]/15 hover:border-[#20201E]"
                }`}
              >
                <div className="flex items-start justify-between gap-2 relative z-10">
                  <span className="rounded-full bg-[#20201E]/12 backdrop-blur-sm px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider">
                    {String(count).padStart(2, "0")} Pieces
                  </span>
                  <span className="h-9 w-9 rounded-full bg-[#F6F1E8] text-[#20201E] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Masked Category Photo */}
                <div
                  className={`relative my-4 h-36 w-full overflow-hidden border border-black/15 ${
                    isArch ? "rounded-t-[90px] rounded-b-2xl" : "rounded-2xl"
                  }`}
                >
                  <Image
                    src={cat.image || "/images/sofa-sunlit-cream.jpg"}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 24vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="relative z-10">
                  <h3 className="font-display text-xl font-bold leading-snug group-hover:translate-x-1 transition-transform">
                    {cat.name}
                  </h3>
                  <p className="text-xs opacity-85 mt-1 line-clamp-2">
                    {cat.tagline}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
