import { connection, NextRequest, NextResponse } from "next/server";
import { getCatalogData } from "@/lib/db";

export async function GET(request: NextRequest) {
  await connection();
  const { searchParams } = request.nextUrl;
  try {
    const { data, storageMode } = await getCatalogData();
    const q = (searchParams.get("q") || "").trim().toLowerCase();
    const category = (searchParams.get("category") || "all").trim();
    const sort = (searchParams.get("sort") || "featured").trim();
    const featuredOnly = searchParams.get("featured") === "true";

    let products = [...data.products];

    if (category && category !== "all") {
      products = products.filter((p) => p.categorySlug === category);
    }

    if (featuredOnly) {
      products = products.filter((p) => p.featured);
    }

    if (q) {
      products = products.filter((p) => {
        const haystack = [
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
        return haystack.includes(q);
      });
    }

    if (sort === "name-asc") {
      products.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "name-desc") {
      products.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === "newest") {
      products.sort((a, b) => b.year.localeCompare(a.year));
    } else {
      products.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return NextResponse.json({
      categories: data.categories,
      products,
      siteContent: data.siteContent,
      storageMode,
    });
  } catch (error) {
    console.error("GET /api/catalog failed:", error);
    return NextResponse.json(
      { error: "Failed to load catalog data" },
      { status: 500 }
    );
  }
}
