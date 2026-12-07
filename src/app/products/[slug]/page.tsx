import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft, Sparkles } from "lucide-react";
import { ProductDetailView } from "@/components/ProductDetailView";
import { getCatalogData } from "@/lib/db";

async function ProductPageContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;
  const { data } = await getCatalogData();
  const product = data.products.find((p) => p.slug === slug || p.id === slug);

  if (!product) {
    notFound();
  }

  const related = data.products
    .filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug)
    .concat(
      data.products.filter(
        (p) => p.id !== product.id && p.categorySlug !== product.categorySlug
      )
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F6F1E8] editorial-grain text-[#20201E]">
      {/* Top Floating Return Bar */}
      <header className="sticky top-0 z-40 border-b border-[#20201E]/10 bg-[#F6F1E8]/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between gap-4">
          <Link
            href="/#collection"
            className="inline-flex items-center gap-2 rounded-full border border-[#20201E]/20 bg-[#ECE4D6]/60 px-4 py-2 text-xs sm:text-sm font-semibold hover:bg-[#20201E] hover:text-[#F6F1E8] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Catalog
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 font-display text-sm sm:text-base font-bold tracking-[0.12em] uppercase"
          >
            <span className="h-7 w-7 rounded-full bg-[#20201E] text-[#D9F36A] flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
            {data.siteContent.brandName}
          </Link>

          <span className="hidden sm:inline-block rounded-full bg-[#D9F36A] border border-[#20201E]/20 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
            View-Only Spec Sheet
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
        <ProductDetailView product={product} relatedProducts={related} />
      </main>
    </div>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F6F1E8] flex items-center justify-center font-mono text-xs uppercase tracking-widest">
          Loading Specification Sheet...
        </div>
      }
    >
      <ProductPageContent params={params} />
    </Suspense>
  );
}
