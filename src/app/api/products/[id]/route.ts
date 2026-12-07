import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  deleteProductById,
  getCatalogData,
  getProductBySlugOrId,
  upsertProduct,
} from "@/lib/db";

const patchSchema = z.object({
  name: z.string().min(2).optional(),
  categorySlug: z.string().min(2).optional(),
  shortDescription: z.string().min(4).optional(),
  designStory: z.string().min(4).optional(),
  material: z.string().min(2).optional(),
  dimensions: z.string().min(2).optional(),
  weight: z.string().optional(),
  year: z.string().optional(),
  editionNote: z.string().optional(),
  featured: z.boolean().optional(),
  layoutSize: z.enum(["hero", "wide", "medium", "compact"]).optional(),
  accentColor: z.string().optional(),
  images: z.array(z.string().min(1)).min(1).optional(),
  colors: z
    .array(
      z.object({
        name: z.string().min(1),
        hex: z.string().min(4),
        finish: z.string().default("Matte Finish"),
      })
    )
    .optional(),
  specs: z
    .array(
      z.object({
        label: z.string().min(1),
        value: z.string().min(1),
      })
    )
    .optional(),
  threeDShape: z
    .enum(["sofa", "chair", "table", "lamp", "cabinet", "bed", "vessel", "desk"])
    .optional(),
});

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const product = await getProductBySlugOrId(id);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
  return NextResponse.json({ product });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await isAdminAuthenticated();
  if (!auth.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const existing = await getProductBySlugOrId(id);
  if (!existing) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  try {
    const body = await request.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { data } = await getCatalogData();
    let categoryName = existing.categoryName;
    if (parsed.data.categorySlug) {
      const cat = data.categories.find(
        (c) => c.slug === parsed.data.categorySlug
      );
      if (!cat) {
        return NextResponse.json(
          { error: "Invalid categorySlug" },
          { status: 400 }
        );
      }
      categoryName = cat.name;
    }

    const updated = await upsertProduct({
      ...existing,
      ...parsed.data,
      categoryName,
      updatedAt: new Date().toISOString(),
    });

    return NextResponse.json({ product: updated });
  } catch (error) {
    console.error("PATCH /api/products/[id] failed:", error);
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await isAdminAuthenticated();
  if (!auth.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const deleted = await deleteProductById(id);
  if (!deleted) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
