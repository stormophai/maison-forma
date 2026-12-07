"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { Product } from "@/types/catalog";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function SearchOverlay({
  open,
  onClose,
  products,
  onSelectProduct,
}: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter((p) =>
      [p.name, p.categoryName, p.material, p.shortDescription]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [query, products]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] bg-[#20201E]/80 backdrop-blur-md p-4 sm:p-8 flex items-start justify-center pt-16 sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Search Furniture Catalog"
            className="w-full max-w-3xl rounded-[32px] bg-[#F6F1E8] border-2 border-[#20201E] p-5 sm:p-7 shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#20201E]/15 pb-4">
              <Search className="w-5 h-5 text-[#455BFF] shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pieces by name, material (oak, bouclé, walnut), or room..."
                className="flex-1 bg-transparent text-base sm:text-lg font-medium text-[#20201E] placeholder:text-[#20201E]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="h-9 w-9 rounded-full bg-[#ECE4D6] flex items-center justify-center hover:bg-[#FF7849] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 max-h-[58vh] overflow-y-auto space-y-2.5 pr-1">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#20201E]/55">
                {query
                  ? `${matches.length} Matching Pieces`
                  : "Suggested Studio Highlights"}
              </p>

              {matches.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#20201E]/65">
                  No pieces matched &ldquo;{query}&rdquo;. Try searching &ldquo;oak&rdquo;,
                  &ldquo;sofa&rdquo;, or &ldquo;lighting&rdquo;.
                </p>
              ) : (
                matches.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectProduct(p);
                    }}
                    className="w-full flex items-center gap-4 rounded-2xl p-2.5 hover:bg-[#D9F36A]/45 transition-colors text-left cursor-pointer group"
                  >
                    <div className="relative h-16 w-20 rounded-xl overflow-hidden shrink-0 bg-[#ECE4D6]">
                      <Image
                        src={p.images[0] || "/images/sofa-sunlit-cream.jpg"}
                        alt={p.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#455BFF]">
                        {p.categoryName}
                      </span>
                      <p className="font-display text-base sm:text-lg font-bold truncate">
                        {p.name}
                      </p>
                      <p className="text-xs text-[#20201E]/65 truncate">
                        {p.material} · {p.dimensions}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#20201E]/50 group-hover:translate-x-1 group-hover:text-[#20201E] transition-all shrink-0" />
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
