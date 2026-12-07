"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { ProductDetailView } from "@/components/ProductDetailView";
import { Product } from "@/types/catalog";

interface ProductDetailModalProps {
  product: Product | null;
  allProducts: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onInquireProduct: (product: Product) => void;
}

export function ProductDetailModal({
  product,
  allProducts,
  onClose,
  onSelectProduct,
  onInquireProduct,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [product, onClose]);

  const related = product
    ? allProducts
        .filter(
          (p) => p.id !== product.id && p.categorySlug === product.categorySlug
        )
        .concat(
          allProducts.filter(
            (p) => p.id !== product.id && p.categorySlug !== product.categorySlug
          )
        )
        .slice(0, 3)
    : [];

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] bg-[#20201E]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-[34px] bg-[#F6F1E8] border-2 border-[#20201E] p-5 sm:p-8 lg:p-10 shadow-2xl my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="sticky top-0 float-right z-20 h-11 w-11 rounded-full bg-[#20201E] text-[#F6F1E8] flex items-center justify-center hover:bg-[#FF7849] hover:text-[#20201E] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <ProductDetailView
              product={product}
              relatedProducts={related}
              onSelectRelated={(p) => onSelectProduct(p)}
              onInquireProduct={(p) => {
                onClose();
                onInquireProduct(p);
              }}
              isModal
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
