"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CatalogSection } from "@/components/CatalogSection";
import { ContactSection } from "@/components/ContactSection";
import { ExploreCategories } from "@/components/ExploreCategories";
import { FeaturedCollection } from "@/components/FeaturedCollection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { InspirationGallery } from "@/components/InspirationGallery";
import {
  CustomCursor,
  MotionProvider,
  ScrollProgressIndicator,
} from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { ProductDetailModal } from "@/components/ProductDetailModal";
import { SearchOverlay } from "@/components/SearchOverlay";
import { StoryAndMaterials } from "@/components/StoryAndMaterials";
import { Category, Product, SiteContent } from "@/types/catalog";

interface ShowroomClientProps {
  initialCategories: Category[];
  initialProducts: Product[];
  initialContent: SiteContent;
}

export function ShowroomClient({
  initialCategories,
  initialProducts,
  initialContent,
}: ShowroomClientProps) {
  const searchParams = useSearchParams();
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [siteContent, setSiteContent] = useState<SiteContent>(initialContent);

  const [activeCategory, setActiveCategory] = useState<string>(
    () => searchParams.get("category") || "all"
  );
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [prefilledInquiryProduct, setPrefilledInquiryProduct] =
    useState<Product | null>(() => {
      const inquireSlug = searchParams.get("inquire");
      return inquireSlug
        ? initialProducts.find((p) => p.slug === inquireSlug) ?? null
        : null;
    });
  const [searchOverlayOpen, setSearchOverlayOpen] = useState<boolean>(false);

  // Keyboard shortcut Cmd/Ctrl+K for global search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOverlayOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Refresh dynamic catalog from backend API on mount so admin edits show immediately
  useEffect(() => {
    fetch("/api/catalog", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.products) setProducts(json.products);
        if (json?.categories) setCategories(json.categories);
        if (json?.siteContent) setSiteContent(json.siteContent);
      })
      .catch(() => {});
  }, []);

  const productCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of products) {
      counts[p.categorySlug] = (counts[p.categorySlug] || 0) + 1;
    }
    return counts;
  }, [products]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleCategorySelect = (slug: string) => {
    setActiveCategory(slug);
    scrollToSection("collection");
  };

  const handleInquireProduct = (product: Product) => {
    setPrefilledInquiryProduct(product);
    scrollToSection("contact");
  };

  return (
    <MotionProvider>
      <ScrollProgressIndicator />
      <CustomCursor />

      <Navbar
        brandName={siteContent.brandName}
        onOpenSearch={() => setSearchOverlayOpen(true)}
      />

      <main className="relative z-10 bg-[#F6F1E8] shadow-[0_28px_70px_rgba(32,32,30,0.35)]">
        <HeroSection
          content={siteContent}
          totalPieces={products.length}
          onExploreClick={() => scrollToSection("collection")}
          onDiscoverClick={() => scrollToSection("story")}
        />

        <FeaturedCollection
          products={products}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />

        <ExploreCategories
          categories={categories}
          activeCategory={activeCategory}
          productCounts={productCounts}
          onSelectCategory={handleCategorySelect}
        />

        <CatalogSection
          products={products}
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />

        <StoryAndMaterials content={siteContent} />

        <InspirationGallery
          products={products}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />

        <ContactSection
          content={siteContent}
          prefilledProduct={prefilledInquiryProduct}
          onClearPrefill={() => setPrefilledInquiryProduct(null)}
        />
      </main>

      <Footer
        content={siteContent}
        categories={categories}
        onSelectCategory={handleCategorySelect}
      />

      <ProductDetailModal
        product={selectedProduct}
        allProducts={products}
        onClose={() => setSelectedProduct(null)}
        onSelectProduct={(p) => setSelectedProduct(p)}
        onInquireProduct={handleInquireProduct}
      />

      <SearchOverlay
        open={searchOverlayOpen}
        onClose={() => setSearchOverlayOpen(false)}
        products={products}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />
    </MotionProvider>
  );
}
