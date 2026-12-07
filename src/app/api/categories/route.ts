import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCatalogData, upsertCategory } from "@/lib/db";
import { Category } from "@/types/catalog";

const categorySchema = z.object({
  id: z.string().optional(),
  slug: z.string().min(2).optional(),
  name: z.string().min(2),
  tagline: z.string().default(""),
  description: z.string().default(""),
  accentColor: z.string().default("#455BFF"),
  textColor: z.string().default("#20201E"),
  image: z.string().default("/images/sofa-sunlit-cream.jpg"),
  order: z.number().int().min(1).default(9),
});

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function GET() {
  const { data } = await getCatalogData();
  return NextResponse.json({ categories: data.categories });
}

export async function POST(request: NextRequest) {
  const auth = await isAdminAuthenticated();
  if (!auth.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = categorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const category: Category = {
      id: parsed.data.id || `cat-${crypto.randomUUID().slice(0, 8)}`,
      slug: parsed.data.slug ? slugify(parsed.data.slug) : slugify(parsed.data.name),
      name: parsed.data.name,
      tagline: parsed.data.tagline,
      description: parsed.data.description,
      accentColor: parsed.data.accentColor,
      textColor: parsed.data.textColor,
      image: parsed.data.image,
      order: parsed.data.order,
    };

    const saved = await upsertCategory(category);
    return NextResponse.json({ category: saved }, { status: 201 });
  } catch (error) {
    console.error("POST /api/categories failed:", error);
    return NextResponse.json({ error: "Failed to save category" }, { status: 500 });
  }
}
