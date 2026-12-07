"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Eye,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { SplitTextReveal, TiltCard } from "@/components/MotionPrimitives";
import { Category, Product } from "@/types/catalog";

interface CatalogSectionProps {
  products: Product[];
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (slug: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  onSelectProduct: (product: Product) => void;
}

export function CatalogSection({
  products,
  categories,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onSelectProduct,
}: CatalogSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeColorMap, setActiveColorMap] = useState<Record<string, number>>({});

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = [...products];

    if (activeCategory !== "all") {
      list = list.filter((p) => p.categorySlug === activeCategory);
    }

    if (q) {
      list = list.filter((p) => {
        const hay = [
          p.name,
          p.categoryName,
          p.shortDescription,
          p.material,
          p.dimensions,
          p.editionNote,
          ...p.colors.map((c) => c.name),
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      });
    }

    if (sortBy === "name-asc") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      list.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "newest") {
      list.sort((a, b) => b.year.localeCompare(a.year));
    } else {
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [products, activeCategory, searchQuery, sortBy]);

  const activeCategoryObj = categories.find((c) => c.slug === activeCategory);

  return (
    <section
      id="collection"
      className="py-20 sm:py-28 bg-[#ECE4D6]/60 border-y border-[#20201E]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Catalog Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#D9F36A] border border-[#20201E] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#20201E] mb-4">
              Interactive Archive · View-Only
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#20201E]">
              <SplitTextReveal text="The Furniture" />{" "}
              <span className="font-serif italic font-normal text-[#455BFF]">
                Catalog
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#20201E]/75">
            {activeCategoryObj
              ? activeCategoryObj.description
              : "Every piece is presented with full architectural specifications, tactile finish swatches, and interactive 3D geometry."}
          </p>
        </div>

        {/* Live Search + Sort + Category Filter Bar */}
        <div className="rounded-[28px] bg-[#F6F1E8] border border-[#20201E]/15 p-4 sm:p-5 shadow-sm mb-10">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#20201E]/50 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search sofas, travertine, oak, bouclé, dimensions..."
                aria-label="Search furniture catalog"
                className="w-full rounded-full bg-[#ECE4D6]/70 border border-[#20201E]/15 pl-11 pr-10 py-3 text-sm text-[#20201E] placeholder:text-[#20201E]/45 focus:outline-none focus:border-[#455BFF] focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-[#20201E]/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort & Result Counter */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-full bg-[#ECE4D6]/70 border border-[#20201E]/15 px-4 py-2.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#455BFF]" />
                <label htmlFor="catalog-sort" className="sr-only">
                  Sort catalog
                </label>
                <select
                  id="catalog-sort"
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value)}
                  className="bg-transparent text-xs sm:text-sm font-medium text-[#20201E] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Sort: Curated Featured</option>
                  <option value="name-asc">Sort: Name (A → Z)</option>
                  <option value="name-desc">Sort: Name (Z → A)</option>
                  <option value="newest">Sort: Edition Year</option>
                </select>
              </div>

              <span className="font-mono text-xs uppercase tracking-wider text-[#20201E]/65 px-2">
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "piece" : "pieces"}
              </span>
            </div>
          </div>

          {/* Animated Category Filter Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onCategoryChange("all")}
              className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                activeCategory === "all"
                  ? "text-[#F6F1E8]"
                  : "text-[#20201E]/75 hover:text-[#20201E] bg-[#ECE4D6]/70"
              }`}
            >
              {activeCategory === "all" && (
                <motion.span
                  layoutId="catalog-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-[#20201E] -z-0"
                />
              )}
              <span className="relative z-10">All Pieces</span>
            </button>

            {categories.map((cat) => {
              const isActive = activeCategory === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.slug)}
                  className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#F6F1E8]"
                      : "text-[#20201E]/75 hover:text-[#20201E] bg-[#ECE4D6]/70"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="catalog-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#455BFF] -z-0"
                    />
                  )}
                  <span className="relative z-10">{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Product Grid */}
        {filteredProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[32px] bg-[#F6F1E8] border border-[#20201E]/15 p-12 text-center"
          >
            <p className="font-display text-2xl font-bold mb-2">
              No matching furniture pieces found
            </p>
            <p className="text-sm text-[#20201E]/70 mb-6">
              Try clearing your search term or exploring all eight categories.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange("");
                onCategoryChange("all");
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#20201E] text-[#F6F1E8] px-6 py-3 text-sm font-semibold hover:bg-[#455BFF] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Catalog Filters
            </button>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 auto-rows-auto"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => {
                const isHeroCard =
                  product.layoutSize === "hero" || index === 0;
                const isWideCard =
                  !isHeroCard &&
                  (product.layoutSize === "wide" || index % 5 === 3);

                const colSpanClass = isHeroCard
                  ? "md:col-span-6 lg:col-span-8"
                  : isWideCard
                    ? "md:col-span-6 lg:col-span-7"
                    : "md:col-span-3 lg:col-span-5";

                const activeColorIdx = activeColorMap[product.id] ?? 0;
                const selectedColor = product.colors[activeColorIdx] ?? product.colors[0];
                const isHovered = hoveredId === product.id;
                const primaryImage = product.images[0] || "/images/sofa-sunlit-cream.jpg";
                const secondaryImage = product.images[1] || primaryImage;

                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 18 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className={colSpanClass}
                  >
                    <TiltCard className="h-full">
                      <article
                        onMouseEnter={() => setHoveredId(product.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        className="group h-full rounded-[32px] bg-[#F6F1E8] border border-[#20201E]/15 p-4 sm:p-6 flex flex-col justify-between shadow-[0_12px_32px_rgba(32,32,30,0.05)] hover:shadow-[0_24px_56px_rgba(32,32,30,0.12)] hover:border-[#20201E]/35 transition-all duration-300"
                      >
                        <div>
                          {/* Top Meta Row */}
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                            <span
                              style={{ backgroundColor: product.accentColor }}
                              className="inline-flex items-center rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#20201E] border border-[#20201E]/15"
                            >
                              {product.categoryName}
                            </span>
                            <span className="font-mono text-[11px] text-[#20201E]/60">
                              {product.editionNote} · {product.year}
                            </span>
                          </div>

                          {/* Image Frame with Hover Secondary Angle Transition & Zoom */}
                          <div
                            data-cursor="VIEW"
                            onClick={() => onSelectProduct(product)}
                            className={`relative w-full overflow-hidden rounded-[24px] bg-[#ECE4D6] mb-5 cursor-pointer ${
                              isHeroCard
                                ? "h-72 sm:h-96"
                                : isWideCard
                                  ? "h-64 sm:h-80"
                                  : "h-64 sm:h-72"
                            }`}
                          >
                            <Image
                              src={primaryImage}
                              alt={product.name}
                              fill
                              sizes="(max-width: 768px) 95vw, (max-width: 1200px) 60vw, 50vw"
                              className={`object-cover transition-all duration-700 ${
                                isHovered && secondaryImage !== primaryImage
                                  ? "opacity-0 scale-105"
                                  : "opacity-100 group-hover:scale-105"
                              }`}
                            />
                            {secondaryImage !== primaryImage && (
                              <Image
                                src={secondaryImage}
                                alt={`${product.name} alternate angle`}
                                fill
                                sizes="(max-width: 768px) 95vw, (max-width: 1200px) 60vw, 50vw"
                                className={`object-cover transition-all duration-700 ${
                                  isHovered
                                    ? "opacity-100 scale-105"
                                    : "opacity-0 scale-100"
                                }`}
                              />
                            )}

                            {/* Floating Quick Inspect Pill */}
                            <div className="absolute top-3.5 right-3.5 rounded-full bg-[#F6F1E8]/90 backdrop-blur-sm border border-[#20201E]/15 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#20201E] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all">
                              Inspect 3D & Specs
                            </div>
                          </div>

                          {/* Title & Short Description */}
                          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#20201E] mb-2">
                            {product.name}
                          </h3>
                          <p className="text-sm text-[#20201E]/75 leading-relaxed mb-4">
                            {product.shortDescription}
                          </p>
                        </div>

                        {/* Material, Dimensions & Swatches */}
                        <div className="pt-4 border-t border-[#20201E]/10 space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                            <div>
                              <span className="block font-mono uppercase tracking-wider text-[10px] text-[#20201E]/50">
                                Materiality
                              </span>
                              <span className="font-medium text-[#20201E] line-clamp-1">
                                {product.material}
                              </span>
                            </div>
                            <div>
                              <span className="block font-mono uppercase tracking-wider text-[10px] text-[#20201E]/50">
                                Dimensions
                              </span>
                              <span className="font-mono text-[11px] text-[#20201E]">
                                {product.dimensions}
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                            {/* Interactive Colorway Swatches */}
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1.5">
                                {product.colors.map((color, cIdx) => (
                                  <button
                                    key={color.name}
                                    type="button"
                                    onClick={() =>
                                      setActiveColorMap((prev) => ({
                                        ...prev,
                                        [product.id]: cIdx,
                                      }))
                                    }
                                    title={`${color.name} — ${color.finish}`}
                                    aria-label={`Preview ${color.name}`}
                                    style={{ backgroundColor: color.hex }}
                                    className={`h-5 w-5 rounded-full border transition-transform cursor-pointer ${
                                      activeColorIdx === cIdx
                                        ? "border-[#20201E] scale-125 ring-2 ring-[#20201E]/25"
                                        : "border-[#20201E]/25 hover:scale-110"
                                    }`}
                                  />
                                ))}
                              </div>
                              {selectedColor && (
                                <span className="font-mono text-[11px] text-[#20201E]/70">
                                  {selectedColor.name}
                                </span>
                              )}
                            </div>

                            {/* View Details Actions (Modal + Dedicated Route) */}
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onSelectProduct(product)}
                                className="inline-flex items-center gap-2 rounded-full bg-[#20201E] px-4 py-2 text-xs font-semibold text-[#F6F1E8] hover:bg-[#455BFF] transition-colors cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                View Details
                              </button>
                              <Link
                                href={`/products/${product.slug}`}
                                aria-label={`Open full page for ${product.name}`}
                                className="h-8 w-8 rounded-full border border-[#20201E]/20 flex items-center justify-center text-[#20201E] hover:bg-[#D9F36A] transition-colors"
                              >
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </article>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
