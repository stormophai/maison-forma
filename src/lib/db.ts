import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { SEED_CATALOG } from "@/lib/seed-data";
import { getSupabaseAdminClient, isSupabaseConfigured } from "@/lib/supabase";
import { CatalogData, Category, Inquiry, Product, SiteContent } from "@/types/catalog";

const BUNDLED_DATA_FILE = path.join(process.cwd(), "data", "catalog.json");
const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "maison-forma-data")
  : path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "catalog.json");

function normalizeCatalog(parsed: Partial<CatalogData>): CatalogData {
  return {
    categories: parsed.categories?.length ? parsed.categories : SEED_CATALOG.categories,
    products: parsed.products?.length ? parsed.products : SEED_CATALOG.products,
    inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    siteContent: parsed.siteContent ?? SEED_CATALOG.siteContent,
  };
}

async function ensureLocalCatalog(): Promise<CatalogData> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return normalizeCatalog(JSON.parse(raw) as Partial<CatalogData>);
  } catch {
    let initial = structuredClone(SEED_CATALOG);
    if (DATA_FILE !== BUNDLED_DATA_FILE) {
      try {
        const bundledRaw = await fs.readFile(BUNDLED_DATA_FILE, "utf-8");
        initial = normalizeCatalog(JSON.parse(bundledRaw) as Partial<CatalogData>);
      } catch {
        // Use SEED_CATALOG fallback
      }
    }
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(DATA_FILE, JSON.stringify(initial, null, 2), "utf-8");
    } catch {
      // Ignore read-only filesystem errors during build/prerender
    }
    return initial;
  }
}

async function writeLocalCatalog(data: CatalogData): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}

function mapSupabaseProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    categorySlug: String(row.category_slug),
    categoryName: String(row.category_name),
    shortDescription: String(row.short_description ?? ""),
    designStory: String(row.design_story ?? ""),
    material: String(row.material ?? ""),
    dimensions: String(row.dimensions ?? ""),
    weight: String(row.weight ?? ""),
    year: String(row.year ?? "2026"),
    editionNote: String(row.edition_note ?? "Studio Edition"),
    featured: Boolean(row.featured),
    layoutSize: (row.layout_size as Product["layoutSize"]) || "medium",
    accentColor: String(row.accent_color ?? "#455BFF"),
    images: Array.isArray(row.images) ? (row.images as string[]) : [],
    colors: Array.isArray(row.colors) ? (row.colors as Product["colors"]) : [],
    specs: Array.isArray(row.specs) ? (row.specs as Product["specs"]) : [],
    threeDShape: (row.three_d_shape as Product["threeDShape"]) || "sofa",
    createdAt: String(row.created_at ?? new Date().toISOString()),
    updatedAt: String(row.updated_at ?? new Date().toISOString()),
  };
}

function toSupabaseProductRow(product: Product) {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    category_slug: product.categorySlug,
    category_name: product.categoryName,
    short_description: product.shortDescription,
    design_story: product.designStory,
    material: product.material,
    dimensions: product.dimensions,
    weight: product.weight,
    year: product.year,
    edition_note: product.editionNote,
    featured: product.featured,
    layout_size: product.layoutSize,
    accent_color: product.accentColor,
    images: product.images,
    colors: product.colors,
    specs: product.specs,
    three_d_shape: product.threeDShape,
    created_at: product.createdAt,
    updated_at: product.updatedAt,
  };
}

export async function getCatalogData(): Promise<{
  data: CatalogData;
  storageMode: "supabase" | "local-json";
}> {
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      try {
        const [catRes, prodRes, inqRes, contentRes] = await Promise.all([
          sb.from("categories").select("*").order("sort_order", { ascending: true }),
          sb.from("products").select("*").order("created_at", { ascending: false }),
          sb.from("inquiries").select("*").order("created_at", { ascending: false }),
          sb.from("site_content").select("*").limit(1).maybeSingle(),
        ]);

        if (!catRes.error && !prodRes.error) {
          const categories: Category[] = (catRes.data ?? []).map((c) => ({
            id: String(c.id),
            slug: String(c.slug),
            name: String(c.name),
            tagline: String(c.tagline ?? ""),
            description: String(c.description ?? ""),
            accentColor: String(c.accent_color ?? "#455BFF"),
            textColor: String(c.text_color ?? "#20201E"),
            image: String(c.image ?? "/images/sofa-sunlit-cream.jpg"),
            order: Number(c.sort_order ?? 1),
          }));

          const products: Product[] = (prodRes.data ?? []).map((p) =>
            mapSupabaseProduct(p as Record<string, unknown>)
          );

          const inquiries: Inquiry[] = (inqRes.data ?? []).map((i) => ({
            id: String(i.id),
            name: String(i.name),
            email: String(i.email),
            subject: String(i.subject),
            message: String(i.message),
            productSlug: i.product_slug ? String(i.product_slug) : undefined,
            productName: i.product_name ? String(i.product_name) : undefined,
            status: (i.status as Inquiry["status"]) || "new",
            createdAt: String(i.created_at ?? new Date().toISOString()),
          }));

          const siteContent: SiteContent = contentRes.data?.payload
            ? (contentRes.data.payload as SiteContent)
            : SEED_CATALOG.siteContent;

          return {
            storageMode: "supabase",
            data: {
              categories: categories.length ? categories : SEED_CATALOG.categories,
              products: products.length ? products : SEED_CATALOG.products,
              inquiries,
              siteContent,
            },
          };
        }
      } catch {
        // Fallback gracefully to local persistent store if Supabase tables aren't migrated yet
      }
    }
  }

  const data = await ensureLocalCatalog();
  return { data, storageMode: "local-json" };
}

export async function getProductBySlugOrId(slugOrId: string): Promise<Product | null> {
  const { data } = await getCatalogData();
  return (
    data.products.find((p) => p.slug === slugOrId || p.id === slugOrId) ?? null
  );
}

export async function upsertProduct(product: Product): Promise<Product> {
  const { data, storageMode } = await getCatalogData();

  if (storageMode === "supabase") {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { error } = await sb
        .from("products")
        .upsert(toSupabaseProductRow(product), { onConflict: "id" });
      if (!error) return product;
    }
  }

  const idx = data.products.findIndex((p) => p.id === product.id);
  if (idx >= 0) {
    data.products[idx] = product;
  } else {
    data.products.unshift(product);
  }
  await writeLocalCatalog(data);
  return product;
}

export async function deleteProductById(id: string): Promise<boolean> {
  const { data, storageMode } = await getCatalogData();

  if (storageMode === "supabase") {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { error } = await sb.from("products").delete().eq("id", id);
      if (!error) return true;
    }
  }

  const before = data.products.length;
  data.products = data.products.filter((p) => p.id !== id);
  if (data.products.length === before) return false;
  await writeLocalCatalog(data);
  return true;
}

export async function upsertCategory(category: Category): Promise<Category> {
  const { data, storageMode } = await getCatalogData();

  if (storageMode === "supabase") {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { error } = await sb.from("categories").upsert(
        {
          id: category.id,
          slug: category.slug,
          name: category.name,
          tagline: category.tagline,
          description: category.description,
          accent_color: category.accentColor,
          text_color: category.textColor,
          image: category.image,
          sort_order: category.order,
        },
        { onConflict: "id" }
      );
      if (!error) return category;
    }
  }

  const idx = data.categories.findIndex((c) => c.id === category.id);
  if (idx >= 0) {
    data.categories[idx] = category;
  } else {
    data.categories.push(category);
  }
  data.categories.sort((a, b) => a.order - b.order);

  // Sync categoryName on matching products
  data.products = data.products.map((p) =>
    p.categorySlug === category.slug ? { ...p, categoryName: category.name } : p
  );

  await writeLocalCatalog(data);
  return category;
}

export async function deleteCategoryById(id: string): Promise<boolean> {
  const { data, storageMode } = await getCatalogData();

  if (storageMode === "supabase") {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { error } = await sb.from("categories").delete().eq("id", id);
      if (!error) return true;
    }
  }

  const before = data.categories.length;
  data.categories = data.categories.filter((c) => c.id !== id);
  if (data.categories.length === before) return false;
  await writeLocalCatalog(data);
  return true;
}

export async function updateSiteContent(content: SiteContent): Promise<SiteContent> {
  const { data, storageMode } = await getCatalogData();

  if (storageMode === "supabase") {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { error } = await sb
        .from("site_content")
        .upsert({ id: "singleton", payload: content }, { onConflict: "id" });
      if (!error) return content;
    }
  }

  data.siteContent = content;
  await writeLocalCatalog(data);
  return content;
}

export async function addInquiry(inquiry: Inquiry): Promise<Inquiry> {
  const { data, storageMode } = await getCatalogData();

  if (storageMode === "supabase") {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { error } = await sb.from("inquiries").insert({
        id: inquiry.id,
        name: inquiry.name,
        email: inquiry.email,
        subject: inquiry.subject,
        message: inquiry.message,
        product_slug: inquiry.productSlug ?? null,
        product_name: inquiry.productName ?? null,
        status: inquiry.status,
        created_at: inquiry.createdAt,
      });
      if (!error) return inquiry;
    }
  }

  data.inquiries.unshift(inquiry);
  await writeLocalCatalog(data);
  return inquiry;
}

export async function updateInquiryStatus(
  id: string,
  status: Inquiry["status"]
): Promise<boolean> {
  const { data, storageMode } = await getCatalogData();

  if (storageMode === "supabase") {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { error } = await sb.from("inquiries").update({ status }).eq("id", id);
      if (!error) return true;
    }
  }

  const target = data.inquiries.find((i) => i.id === id);
  if (!target) return false;
  target.status = status;
  await writeLocalCatalog(data);
  return true;
}
