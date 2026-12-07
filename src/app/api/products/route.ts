import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCatalogData, upsertProduct } from "@/lib/db";
import { Product } from "@/types/catalog";

const productSchema = z.object({
  id: z.string().optional(),
  slug: z.string().min(2).optional(),
  name: z.string().min(2),
  categorySlug: z.string().min(2),
  shortDescription: z.string().min(4),
  designStory: z.string().min(4),
  material: z.string().min(2),
  dimensions: z.string().min(2),
  weight: z.string().default("—"),
  year: z.string().default("2026"),
  editionNote: z.string().default("Studio Edition"),
  featured: z.boolean().default(false),
  layoutSize: z.enum(["hero", "wide", "medium", "compact"]).default("medium"),
  accentColor: z.string().default("#455BFF"),
  images: z.array(z.string().min(1)).min(1),
  colors: z
    .array(
      z.object({
        name: z.string().min(1),
        hex: z.string().min(4),
        finish: z.string().default("Matte Finish"),
      })
    )
    .min(1),
  specs: z
    .array(
      z.object({
        label: z.string().min(1),
        value: z.string().min(1),
      })
    )
    .default([]),
  threeDShape: z
    .enum(["sofa", "chair", "table", "lamp", "cabinet", "bed", "vessel", "desk"])
    .default("sofa"),
});

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function GET() {
  const { data } = await getCatalogData();
  return NextResponse.json({ products: data.products });
}

export async function POST(request: NextRequest) {
  const auth = await isAdminAuthenticated();
  if (!auth.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { data } = await getCatalogData();
    const category = data.categories.find(
      (c) => c.slug === parsed.data.categorySlug
    );
    if (!category) {
      return NextResponse.json(
        { error: "Selected category does not exist" },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const baseSlug = parsed.data.slug
      ? slugify(parsed.data.slug)
      : slugify(parsed.data.name);

    const uniqueSlug = data.products.some(
      (p) => p.slug === baseSlug && p.id !== parsed.data.id
    )
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const product: Product = {
      id: parsed.data.id || `prod-${crypto.randomUUID().slice(0, 8)}`,
      slug: uniqueSlug,
      name: parsed.data.name,
      categorySlug: category.slug,
      categoryName: category.name,
      shortDescription: parsed.data.shortDescription,
      designStory: parsed.data.designStory,
      material: parsed.data.material,
      dimensions: parsed.data.dimensions,
      weight: parsed.data.weight,
      year: parsed.data.year,
      editionNote: parsed.data.editionNote,
      featured: parsed.data.featured,
      layoutSize: parsed.data.layoutSize,
      accentColor: parsed.data.accentColor,
      images: parsed.data.images,
      colors: parsed.data.colors,
      specs: parsed.data.specs,
      threeDShape: parsed.data.threeDShape,
      createdAt: now,
      updatedAt: now,
    };

    const saved = await upsertProduct(product);
    return NextResponse.json({ product: saved }, { status: 201 });
  } catch (error) {
    console.error("POST /api/products failed:", error);
    return NextResponse.json({ error: "Failed to save product" }, { status: 500 });
  }
}
