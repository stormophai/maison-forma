"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SplitTextReveal } from "@/components/MotionPrimitives";
import { Product } from "@/types/catalog";

interface InspirationGalleryProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

const INSPIRATION_TILES = [
  {
    id: "insp-1",
    title: "Sunlit Bouclé Salon",
    room: "Living Room",
    image: "/images/sofa-sunlit-cream.jpg",
    productSlug: "nuvola-curved-boucle-sofa",
    heightClass: "h-80 sm:h-96",
    badgeColor: "#455BFF",
    badgeText: "#F6F1E8",
  },
  {
    id: "insp-2",
    title: "Warm Oak Dining Ritual",
    room: "Dining Room",
    image: "/images/table-dining-oak.jpg",
    productSlug: "monolith-oak-atelier-dining-table",
    heightClass: "h-64 sm:h-72",
    badgeColor: "#FF7849",
    badgeText: "#20201E",
  },
  {
    id: "insp-3",
    title: "Woven Timber Corner",
    room: "Reading Nook",
    image: "/images/chair-woven-wood.jpg",
    productSlug: "kanso-woven-back-dining-chair",
    heightClass: "h-72 sm:h-88",
    badgeColor: "#D9F36A",
    badgeText: "#20201E",
  },
  {
    id: "insp-4",
    title: "Soft Linen Sanctuary",
    room: "Bedroom",
    image: "/images/bed-sleek-linen.jpg",
    productSlug: "riposo-linen-platform-bed",
    heightClass: "h-64 sm:h-76",
    badgeColor: "#B9C8AE",
    badgeText: "#20201E",
  },
  {
    id: "insp-5",
    title: "Fluted Credenza Styling",
    room: "Gallery Hall",
    image: "/images/cabinet-sideboard-modern.jpg",
    productSlug: "arco-fluted-walnut-credenza",
    heightClass: "h-80 sm:h-96",
    badgeColor: "#C8B8FF",
    badgeText: "#20201E",
  },
  {
    id: "insp-6",
    title: "Architectural Workspace",
    room: "Studio Office",
    image: "/images/office-wood-studio.jpg",
    productSlug: "atelier-minimal-writing-desk",
    heightClass: "h-64 sm:h-80",
    badgeColor: "#D9F36A",
    badgeText: "#20201E",
  },
  {
    id: "insp-7",
    title: "Ambient Evening Shadows",
    room: "Lounge Lighting",
    image: "/images/lamp-shadow-wall.jpg",
    productSlug: "lumina-sculptural-floor-totem",
    heightClass: "h-72 sm:h-84",
    badgeColor: "#FF7849",
    badgeText: "#F6F1E8",
  },
  {
    id: "insp-8",
    title: "Ceramic Still Life",
    room: "Tabletop Objects",
    image: "/images/decor-vases-minimal.jpg",
    productSlug: "forma-ceramic-vessel-trio",
    heightClass: "h-64 sm:h-72",
    badgeColor: "#455BFF",
    badgeText: "#F6F1E8",
  },
  {
    id: "insp-9",
    title: "Open Concept Living",
    room: "Architectural Loft",
    image: "/images/sofa-spacious-lounge.jpg",
    productSlug: "alto-plinth-modular-sofa",
    heightClass: "h-72 sm:h-84",
    badgeColor: "#C8B8FF",
    badgeText: "#20201E",
  },
];

export function InspirationGallery({
  products,
  onSelectProduct,
}: InspirationGalleryProps) {
  const handleTileClick = (slug: string) => {
    const match = products.find((p) => p.slug === slug) ?? products[0];
    if (match) onSelectProduct(match);
  };

  return (
    <section className="py-20 sm:py-28 bg-[#F6F1E8] editorial-grain">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#455BFF] font-bold mb-3">
              Spatial Moodboard
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#20201E]">
              <SplitTextReveal text="Inspiration" />{" "}
              <span className="font-serif italic font-normal text-[#FF7849]">
                Gallery
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#20201E]/75">
            Real-world room compositions showing how sculptural silhouettes, wood
            tones, and color accents live together. Click any vignette to inspect
            the featured piece.
          </p>
        </div>

        {/* True CSS Columns Masonry */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {INSPIRATION_TILES.map((tile, idx) => (
            <motion.button
              key={tile.id}
              type="button"
              onClick={() => handleTileClick(tile.productSlug)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (idx % 3) * 0.08 }}
              data-cursor="INSPECT"
              className={`group relative block w-full break-inside-avoid rounded-[28px] overflow-hidden border border-[#20201E]/15 bg-[#ECE4D6] cursor-pointer text-left ${tile.heightClass}`}
            >
              <Image
                src={tile.image}
                alt={tile.title}
                fill
                sizes="(max-width: 640px) 95vw, (max-width: 1024px) 48vw, 32vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#20201E]/75 via-[#20201E]/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-4 left-4">
                <span
                  style={{
                    backgroundColor: tile.badgeColor,
                    color: tile.badgeText,
                  }}
                  className="inline-block rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider"
                >
                  {tile.room}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-[#F6F1E8]">
                <span className="font-display text-lg sm:text-xl font-bold">
                  {tile.title}
                </span>
                <span className="h-9 w-9 rounded-full bg-[#F6F1E8] text-[#20201E] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-45 group-hover:bg-[#D9F36A]">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
