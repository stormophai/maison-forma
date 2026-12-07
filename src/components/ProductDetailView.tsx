"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Box,
  Check,
  Image as ImageIcon,
  Layers,
  Maximize2,
  MessageSquare,
  Ruler,
  X,
} from "lucide-react";
import { ThreeFurniturePreview } from "@/components/ThreeFurniturePreview";
import { Product } from "@/types/catalog";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
  onSelectRelated?: (product: Product) => void;
  onInquireProduct?: (product: Product) => void;
  isModal?: boolean;
}

export function ProductDetailView({
  product,
  relatedProducts,
  onSelectRelated,
  onInquireProduct,
  isModal = false,
}: ProductDetailViewProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [viewMode, setViewMode] = useState<"gallery" | "3d">("gallery");
  const [zoomOpen, setZoomOpen] = useState(false);

  const selectedColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const activeImage =
    product.images[activeImageIdx] || product.images[0] || "/images/sofa-sunlit-cream.jpg";

  return (
    <div className="text-[#20201E]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Visual Stage (Gallery + Interactive 3D Switcher) */}
        <div className="lg:col-span-7 space-y-4">
          {/* View Mode Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-full bg-[#ECE4D6] p-1 border border-[#20201E]/15">
              <button
                type="button"
                onClick={() => setViewMode("gallery")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === "gallery"
                    ? "bg-[#20201E] text-[#F6F1E8]"
                    : "text-[#20201E]/75 hover:text-[#20201E]"
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                Studio Photos
              </button>
              <button
                type="button"
                onClick={() => setViewMode("3d")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === "3d"
                    ? "bg-[#455BFF] text-[#F6F1E8]"
                    : "text-[#20201E]/75 hover:text-[#20201E]"
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                3D Geometry Study
              </button>
            </div>

            {viewMode === "gallery" && (
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#20201E]/20 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider hover:bg-[#D9F36A] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Zoom Image
              </button>
            )}
          </div>

          {/* Primary Stage */}
          <div className="relative w-full h-[340px] sm:h-[460px] rounded-[28px] overflow-hidden bg-[#ECE4D6] border border-[#20201E]/15">
            {viewMode === "gallery" ? (
              <motion.div
                key={activeImage}
                initial={{ opacity: 0.35, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                onClick={() => setZoomOpen(true)}
                className="relative h-full w-full cursor-zoom-in group"
              >
                <Image
                  src={activeImage}
                  alt={`${product.name} — view ${activeImageIdx + 1}`}
                  fill
                  sizes="(max-width: 1024px) 95vw, 55vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            ) : (
              <ThreeFurniturePreview
                shape={product.threeDShape}
                colorHex={selectedColor?.hex || product.accentColor}
                productName={product.name}
              />
            )}
          </div>

          {/* Angle Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex flex-wrap gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => {
                    setActiveImageIdx(idx);
                    setViewMode("gallery");
                  }}
                  aria-label={`View angle ${idx + 1}`}
                  className={`relative h-20 w-24 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImageIdx === idx && viewMode === "gallery"
                      ? "border-[#455BFF] ring-2 ring-[#455BFF]/25"
                      : "border-[#20201E]/15 opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Architectural Details Column */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                style={{ backgroundColor: product.accentColor }}
                className="rounded-full px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#20201E] border border-[#20201E]/15"
              >
                {product.categoryName}
              </span>
              <span className="rounded-full bg-[#ECE4D6] px-3 py-1 font-mono text-[11px] text-[#20201E]/75">
                {product.editionNote} · {product.year}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.04]">
              {product.name}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#20201E]/80">
              {product.shortDescription}
            </p>
          </div>

          {/* Colorway Selection */}
          <div className="rounded-2xl bg-[#ECE4D6]/70 border border-[#20201E]/12 p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#20201E]/60">
                Available Finishes
              </span>
              {selectedColor && (
                <span className="font-mono text-xs font-bold text-[#20201E]">
                  {selectedColor.name} · {selectedColor.finish}
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((color, idx) => {
                const isSelected = idx === selectedColorIdx;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#20201E] text-[#F6F1E8] border-[#20201E]"
                        : "bg-[#F6F1E8] text-[#20201E] border-[#20201E]/20 hover:border-[#20201E]"
                    }`}
                  >
                    <span
                      style={{ backgroundColor: color.hex }}
                      className="h-4 w-4 rounded-full border border-black/20 flex items-center justify-center"
                    >
                      {isSelected && <Check className="w-2.5 h-2.5 text-[#20201E] mix-blend-difference" />}
                    </span>
                    {color.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Core Architectural Specs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[#20201E]/12 bg-[#F6F1E8] p-3.5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#20201E]/55 mb-1">
                <Ruler className="w-3.5 h-3.5 text-[#455BFF]" />
                Dimensions
              </div>
              <p className="font-mono text-xs font-bold">{product.dimensions}</p>
            </div>
            <div className="rounded-2xl border border-[#20201E]/12 bg-[#F6F1E8] p-3.5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#20201E]/55 mb-1">
                <Layers className="w-3.5 h-3.5 text-[#FF7849]" />
                Net Weight
              </div>
              <p className="font-mono text-xs font-bold">{product.weight}</p>
            </div>
          </div>

          {/* Materials & Design Story */}
          <div className="space-y-3 border-t border-[#20201E]/12 pt-4">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#20201E]/55 mb-1">
                Materiality
              </h3>
              <p className="text-sm font-medium text-[#20201E]">{product.material}</p>
            </div>
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#20201E]/55 mb-1">
                Design Story
              </h3>
              <p className="text-sm leading-relaxed text-[#20201E]/80">
                {product.designStory}
              </p>
            </div>
          </div>

          {/* Detailed Technical Sheet */}
          {product.specs.length > 0 && (
            <div className="rounded-2xl border border-[#20201E]/12 overflow-hidden">
              <div className="bg-[#20201E] text-[#F6F1E8] px-4 py-2 font-mono text-[10px] uppercase tracking-widest">
                Technical Specifications (View-Only Catalog)
              </div>
              <dl className="divide-y divide-[#20201E]/10 bg-[#F6F1E8]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="px-4 py-2.5 flex items-baseline justify-between gap-4 text-xs"
                  >
                    <dt className="font-mono text-[#20201E]/60">{spec.label}</dt>
                    <dd className="font-medium text-right">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Inquiry CTA (No Cart / No Purchase) */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {onInquireProduct ? (
              <button
                type="button"
                onClick={() => onInquireProduct(product)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#455BFF] px-6 py-3.5 text-sm font-semibold text-[#F6F1E8] hover:bg-[#20201E] transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                Inquire About This Piece
              </button>
            ) : (
              <Link
                href={`/?inquire=${encodeURIComponent(product.slug)}#contact`}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#455BFF] px-6 py-3.5 text-sm font-semibold text-[#F6F1E8] hover:bg-[#20201E] transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                Inquire About This Piece
              </Link>
            )}

            {isModal && (
              <Link
                href={`/products/${product.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#20201E]/25 px-5 py-3.5 text-xs font-mono uppercase tracking-wider hover:bg-[#D9F36A] transition-colors"
              >
                Full Page
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      {relatedProducts.length > 0 && (
        <div className="mt-12 pt-8 border-t border-[#20201E]/15">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-2xl font-bold">
              Companion{" "}
              <span className="font-serif italic font-normal text-[#455BFF]">
                Objects
              </span>
            </h3>
            <span className="font-mono text-xs text-[#20201E]/60 uppercase">
              Related Pieces
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedProducts.map((rel) => {
              const cardInner = (
                <div className="group rounded-2xl border border-[#20201E]/15 bg-[#ECE4D6]/60 p-3 hover:bg-[#D9F36A]/40 transition-colors cursor-pointer">
                  <div className="relative h-40 w-full rounded-xl overflow-hidden mb-3">
                    <Image
                      src={rel.images[0] || "/images/sofa-sunlit-cream.jpg"}
                      alt={rel.name}
                      fill
                      sizes="(max-width: 640px) 90vw, 240px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#20201E]/60">
                    {rel.categoryName}
                  </p>
                  <p className="font-display text-base font-bold mt-0.5">
                    {rel.name}
                  </p>
                </div>
              );

              if (onSelectRelated) {
                return (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectRelated(rel)}
                    className="text-left"
                  >
                    {cardInner}
                  </button>
                );
              }
              return (
                <Link key={rel.id} href={`/products/${rel.slug}`}>
                  {cardInner}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Lightbox Image Zoom Overlay */}
      {zoomOpen && (
        <div
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-[110] bg-[#20201E]/92 backdrop-blur-md p-6 flex items-center justify-center"
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoomed image"
            className="absolute top-6 right-6 h-11 w-11 rounded-full bg-[#F6F1E8] text-[#20201E] flex items-center justify-center hover:bg-[#D9F36A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="relative w-full max-w-5xl h-[80vh]">
            <Image
              src={activeImage}
              alt={`${product.name} zoomed preview`}
              fill
              sizes="95vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
