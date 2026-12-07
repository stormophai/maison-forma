"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Database,
  Edit3,
  FolderPlus,
  ImagePlus,
  Inbox,
  LayoutGrid,
  Lock,
  LogOut,
  Plus,
  Save,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  Category,
  ColorOption,
  Inquiry,
  Product,
  ProductSpec,
  SiteContent,
  ThreeDShape,
} from "@/types/catalog";

interface AdminDashboardClientProps {
  initialAuthenticated: boolean;
  initialEmail: string | null;
  supabaseConfigured: boolean;
  usingDefaultPassword: boolean;
  storageMode: "supabase" | "local-json";
  initialCategories: Category[];
  initialProducts: Product[];
  initialInquiries: Inquiry[];
  initialContent: SiteContent;
}

type TabKey = "products" | "categories" | "content" | "inquiries";

const EMPTY_PRODUCT = (categories: Category[]): Omit<Product, "id" | "slug" | "createdAt" | "updatedAt"> => ({
  name: "",
  categorySlug: categories[0]?.slug || "sofas-lounge",
  categoryName: categories[0]?.name || "Sofas & Lounge Chairs",
  shortDescription: "",
  designStory: "",
  material: "",
  dimensions: "W 180 × D 85 × H 76 cm",
  weight: "42 kg",
  year: "2026",
  editionNote: "Studio Edition",
  featured: false,
  layoutSize: "medium",
  accentColor: "#455BFF",
  images: ["/images/sofa-sunlit-cream.jpg"],
  colors: [{ name: "Warm Cream", hex: "#F6F1E8", finish: "Matte Finish" }],
  specs: [{ label: "Construction", value: "Kiln-dried hardwood frame" }],
  threeDShape: "sofa",
});

export function AdminDashboardClient({
  initialAuthenticated,
  initialEmail,
  supabaseConfigured,
  usingDefaultPassword,
  storageMode,
  initialCategories,
  initialProducts,
  initialInquiries,
  initialContent,
}: AdminDashboardClientProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [adminEmail, setAdminEmail] = useState(initialEmail || "curator@maisonforma.studio");
  const [loginEmail, setLoginEmail] = useState("curator@maisonforma.studio");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginBusy, setLoginBusy] = useState(false);

  const [tab, setTab] = useState<TabKey>("products");
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries);
  const [siteContent, setSiteContent] = useState<SiteContent>(initialContent);
  const [toast, setToast] = useState<string | null>(null);

  // Product Editor State
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productEditorOpen, setProductEditorOpen] = useState(false);
  const [productDraft, setProductDraft] = useState(EMPTY_PRODUCT(initialCategories));
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);

  // Category Editor State
  const [catDraft, setCatDraft] = useState<Category>({
    id: "",
    slug: "",
    name: "",
    tagline: "",
    description: "",
    accentColor: "#455BFF",
    textColor: "#F6F1E8",
    image: "/images/sofa-sunlit-cream.jpg",
    order: initialCategories.length + 1,
  });
  const [editingCat, setEditingCat] = useState(false);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const refreshProtectedData = async () => {
    const [catRes, inqRes] = await Promise.all([
      fetch("/api/catalog", { cache: "no-store" }),
      fetch("/api/inquiries", { cache: "no-store" }),
    ]);
    if (catRes.ok) {
      const c = await catRes.json();
      setCategories(c.categories);
      setProducts(c.products);
      setSiteContent(c.siteContent);
    }
    if (inqRes.ok) {
      const i = await inqRes.json();
      setInquiries(i.inquiries);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginBusy(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const json = await res.json();
      if (!res.ok) {
        setLoginError(json.error || "Invalid credentials");
      } else {
        setAuthenticated(true);
        setAdminEmail(json.email);
        setLoginPassword("");
        await refreshProtectedData();
      }
    } catch {
      setLoginError("Network error while signing in");
    } finally {
      setLoginBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
  };

  const openNewProduct = () => {
    setEditingProductId(null);
    setProductDraft(EMPTY_PRODUCT(categories));
    setProductEditorOpen(true);
  };

  const openEditProduct = (p: Product) => {
    setEditingProductId(p.id);
    setProductDraft({
      name: p.name,
      categorySlug: p.categorySlug,
      categoryName: p.categoryName,
      shortDescription: p.shortDescription,
      designStory: p.designStory,
      material: p.material,
      dimensions: p.dimensions,
      weight: p.weight,
      year: p.year,
      editionNote: p.editionNote,
      featured: p.featured,
      layoutSize: p.layoutSize,
      accentColor: p.accentColor,
      images: [...p.images],
      colors: p.colors.map((c) => ({ ...c })),
      specs: p.specs.map((s) => ({ ...s })),
      threeDShape: p.threeDShape,
    });
    setProductEditorOpen(true);
  };

  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) {
        notify(json.error || "Upload failed");
      } else {
        setProductDraft((prev) => ({
          ...prev,
          images: [...prev.images, json.url],
        }));
        notify("Image uploaded successfully");
      }
    } catch {
      notify("Error uploading image");
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProduct(true);
    try {
      const url = editingProductId
        ? `/api/products/${editingProductId}`
        : "/api/products";
      const method = editingProductId ? "PATCH" : "POST";

      const payload = {
        ...productDraft,
        images: productDraft.images.filter((u) => u.trim().length > 0),
        colors: productDraft.colors.filter((c) => c.name.trim().length > 0),
        specs: productDraft.specs.filter(
          (s) => s.label.trim().length > 0 && s.value.trim().length > 0
        ),
      };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        notify(json.error || "Could not save product");
      } else {
        await refreshProtectedData();
        setProductEditorOpen(false);
        notify(editingProductId ? "Product updated" : "New product added to catalog");
      }
    } catch {
      notify("Failed to save product");
    } finally {
      setSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!window.confirm(`Delete "${name}" from the catalog?`)) return;
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      notify(`Deleted "${name}"`);
    } else {
      notify("Failed to delete product");
    }
  };

  const handleToggleFeatured = async (p: Product) => {
    const res = await fetch(`/api/products/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ featured: !p.featured }),
    });
    if (res.ok) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === p.id ? { ...item, featured: !item.featured } : item
        )
      );
      notify(p.featured ? "Removed from Featured" : "Marked as Featured");
    }
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingCat
      ? `/api/categories/${catDraft.id}`
      : "/api/categories";
    const method = editingCat ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(catDraft),
    });

    if (res.ok) {
      await refreshProtectedData();
      setEditingCat(false);
      setCatDraft({
        id: "",
        slug: "",
        name: "",
        tagline: "",
        description: "",
        accentColor: "#455BFF",
        textColor: "#F6F1E8",
        image: "/images/sofa-sunlit-cream.jpg",
        order: categories.length + 1,
      });
      notify(editingCat ? "Category updated" : "Category created");
    } else {
      notify("Failed to save category");
    }
  };

  const handleDeleteCategory = async (cat: Category) => {
    const used = products.some((p) => p.categorySlug === cat.slug);
    if (used) {
      notify("Reassign or remove products in this category before deleting.");
      return;
    }
    const res = await fetch(`/api/categories/${cat.id}`, { method: "DELETE" });
    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.id !== cat.id));
      notify("Category deleted");
    }
  };

  const handleSaveSiteContent = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(siteContent),
    });
    if (res.ok) {
      notify("Catalog & storytelling content saved");
    } else {
      notify("Check URL/email formatting before saving content");
    }
  };

  const handleInquiryStatus = async (id: string, status: Inquiry["status"]) => {
    const res = await fetch("/api/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setInquiries((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status } : i))
      );
      notify(`Inquiry marked ${status}`);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#F6F1E8] editorial-grain flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-[34px] bg-[#F6F1E8] border-2 border-[#20201E] p-7 sm:p-9 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#20201E]/70 hover:text-[#455BFF]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Showroom
            </Link>
            <span className="h-9 w-9 rounded-full bg-[#455BFF] text-[#F6F1E8] flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </span>
          </div>

          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight">
              Studio Admin
            </h1>
            <p className="text-sm text-[#20201E]/70 mt-1">
              Sign in to manage catalog products, categories, imagery, and inquiries.
            </p>
          </div>

          {usingDefaultPassword && (
            <div className="rounded-2xl bg-[#D9F36A]/70 border border-[#20201E]/20 p-3.5 text-xs space-y-1">
              <p className="font-bold">Local Studio Mode Active</p>
              <p className="font-mono text-[11px]">
                Default password: <strong>forma-atelier-2026</strong> (set{" "}
                <code>ADMIN_PASSWORD</code> in <code>.env.local</code> for production).
              </p>
            </div>
          )}

          {loginError && (
            <div className="rounded-2xl bg-[#FF7849]/25 border border-[#FF7849] px-4 py-2.5 text-xs font-semibold">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block font-mono text-[11px] uppercase tracking-wider text-[#20201E]/65 mb-1.5"
              >
                Curator Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full rounded-2xl bg-[#ECE4D6] border border-[#20201E]/15 px-4 py-3 text-sm focus:outline-none focus:border-[#455BFF]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block font-mono text-[11px] uppercase tracking-wider text-[#20201E]/65 mb-1.5"
              >
                Studio Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-2xl bg-[#ECE4D6] border border-[#20201E]/15 px-4 py-3 text-sm focus:outline-none focus:border-[#455BFF]"
              />
            </div>

            <button
              type="submit"
              disabled={loginBusy}
              className="w-full rounded-full bg-[#20201E] text-[#F6F1E8] py-3.5 text-sm font-semibold hover:bg-[#455BFF] transition-colors cursor-pointer"
            >
              {loginBusy ? "Verifying..." : "Enter Studio Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F1E8] text-[#20201E]">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[120] rounded-full bg-[#20201E] text-[#D9F36A] px-5 py-3 font-mono text-xs shadow-xl border border-[#D9F36A]/40 flex items-center gap-2">
          <Check className="w-4 h-4" />
          {toast}
        </div>
      )}

      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 border-b border-[#20201E]/12 bg-[#F6F1E8]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#20201E]/20 px-4 py-2 text-xs font-semibold hover:bg-[#20201E] hover:text-[#F6F1E8] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Public Showroom
            </Link>
            <div className="flex items-center gap-2">
              <span className="h-7 w-7 rounded-full bg-[#D9F36A] border border-[#20201E] flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
              <span className="font-display text-base font-bold tracking-wider uppercase">
                Studio CMS
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECE4D6] px-3 py-1.5 font-mono text-[11px]">
              <Database className="w-3.5 h-3.5 text-[#455BFF]" />
              {supabaseConfigured && storageMode === "supabase"
                ? "Supabase Connected"
                : "Local Persistent Store"}
            </span>
            <span className="hidden sm:inline font-mono text-xs text-[#20201E]/65">
              {adminEmail}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#20201E] text-[#F6F1E8] px-4 py-2 text-xs font-semibold hover:bg-[#FF7849] hover:text-[#20201E] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-8 space-y-8">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: "products", label: `Products (${products.length})`, icon: LayoutGrid },
                { key: "categories", label: `Categories (${categories.length})`, icon: FolderPlus },
                { key: "content", label: "Editorial Content", icon: Edit3 },
                { key: "inquiries", label: `Inquiries (${inquiries.length})`, icon: Inbox },
              ] as const
            ).map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold border transition-colors cursor-pointer ${
                  tab === key
                    ? "bg-[#455BFF] text-[#F6F1E8] border-[#455BFF]"
                    : "bg-[#ECE4D6]/70 text-[#20201E] border-[#20201E]/15 hover:bg-[#D9F36A]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>

          {tab === "products" && (
            <button
              type="button"
              onClick={openNewProduct}
              className="inline-flex items-center gap-2 rounded-full bg-[#20201E] text-[#F6F1E8] px-5 py-2.5 text-sm font-semibold hover:bg-[#455BFF] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add New Piece
            </button>
          )}
        </div>

        {/* PRODUCTS TAB */}
        {tab === "products" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((p) => (
              <div
                key={p.id}
                className="rounded-[26px] bg-[#ECE4D6]/60 border border-[#20201E]/15 p-4 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="relative h-44 w-full rounded-2xl overflow-hidden mb-3 bg-[#F6F1E8]">
                    <Image
                      src={p.images[0] || "/images/sofa-sunlit-cream.jpg"}
                      alt={p.name}
                      fill
                      sizes="360px"
                      className="object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleToggleFeatured(p)}
                      title="Toggle featured status"
                      className={`absolute top-2.5 right-2.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase flex items-center gap-1 cursor-pointer ${
                        p.featured
                          ? "bg-[#D9F36A] text-[#20201E] border border-[#20201E]"
                          : "bg-[#20201E]/75 text-[#F6F1E8]"
                      }`}
                    >
                      <Star className="w-3 h-3" />
                      {p.featured ? "Featured" : "Standard"}
                    </button>
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#455BFF]">
                    {p.categoryName}
                  </span>
                  <h3 className="font-display text-lg font-bold mt-0.5">{p.name}</h3>
                  <p className="text-xs text-[#20201E]/70 mt-1 line-clamp-2">
                    {p.material} · {p.dimensions}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#20201E]/10">
                  <div className="flex items-center gap-1">
                    {p.colors.slice(0, 4).map((c) => (
                      <span
                        key={c.name}
                        style={{ backgroundColor: c.hex }}
                        className="h-4 w-4 rounded-full border border-black/20"
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditProduct(p)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#F6F1E8] border border-[#20201E]/20 px-3 py-1.5 text-xs font-semibold hover:bg-[#D9F36A] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(p.id, p.name)}
                      aria-label={`Delete ${p.name}`}
                      className="p-1.5 rounded-full border border-[#20201E]/20 text-[#20201E]/70 hover:bg-[#FF7849] hover:text-[#20201E] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CATEGORIES TAB */}
        {tab === "categories" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-3">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-2xl bg-[#ECE4D6]/60 border border-[#20201E]/15 p-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      style={{ backgroundColor: cat.accentColor }}
                      className="h-12 w-12 rounded-2xl shrink-0 border border-[#20201E]/20"
                    />
                    <div className="min-w-0">
                      <p className="font-display font-bold truncate">{cat.name}</p>
                      <p className="text-xs text-[#20201E]/65 truncate">
                        /{cat.slug} · {cat.tagline}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setCatDraft({ ...cat });
                        setEditingCat(true);
                      }}
                      className="rounded-full bg-[#F6F1E8] border border-[#20201E]/20 px-3.5 py-1.5 text-xs font-semibold hover:bg-[#D9F36A] cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(cat)}
                      className="p-2 rounded-full border border-[#20201E]/20 hover:bg-[#FF7849] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSaveCategory}
              className="lg:col-span-5 rounded-[28px] bg-[#ECE4D6]/70 border border-[#20201E]/15 p-6 space-y-4 h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold">
                  {editingCat ? "Edit Category" : "Add Category"}
                </h2>
                {editingCat && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCat(false);
                      setCatDraft({
                        id: "",
                        slug: "",
                        name: "",
                        tagline: "",
                        description: "",
                        accentColor: "#455BFF",
                        textColor: "#F6F1E8",
                        image: "/images/sofa-sunlit-cream.jpg",
                        order: categories.length + 1,
                      });
                    }}
                    className="text-xs font-mono underline cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <input
                type="text"
                required
                placeholder="Category Name"
                value={catDraft.name}
                onChange={(e) => setCatDraft({ ...catDraft, name: e.target.value })}
                className="w-full rounded-xl bg-[#F6F1E8] border border-[#20201E]/15 px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Short Tagline"
                value={catDraft.tagline}
                onChange={(e) => setCatDraft({ ...catDraft, tagline: e.target.value })}
                className="w-full rounded-xl bg-[#F6F1E8] border border-[#20201E]/15 px-3.5 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Category Editorial Description"
                value={catDraft.description}
                onChange={(e) =>
                  setCatDraft({ ...catDraft, description: e.target.value })
                }
                className="w-full rounded-xl bg-[#F6F1E8] border border-[#20201E]/15 px-3.5 py-2.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <label className="text-xs font-mono">
                  Accent Color
                  <input
                    type="color"
                    value={catDraft.accentColor}
                    onChange={(e) =>
                      setCatDraft({ ...catDraft, accentColor: e.target.value })
                    }
                    className="mt-1 block h-10 w-full rounded-xl cursor-pointer"
                  />
                </label>
                <label className="text-xs font-mono">
                  Text Contrast
                  <select
                    value={catDraft.textColor}
                    onChange={(e) =>
                      setCatDraft({ ...catDraft, textColor: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl bg-[#F6F1E8] border border-[#20201E]/15 px-3 py-2.5 text-sm"
                  >
                    <option value="#20201E">Deep Charcoal</option>
                    <option value="#F6F1E8">Warm Cream</option>
                  </select>
                </label>
              </div>
              <input
                type="text"
                placeholder="Image Path (/images/...)"
                value={catDraft.image}
                onChange={(e) => setCatDraft({ ...catDraft, image: e.target.value })}
                className="w-full rounded-xl bg-[#F6F1E8] border border-[#20201E]/15 px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#20201E] text-[#F6F1E8] py-3 text-sm font-semibold hover:bg-[#455BFF] transition-colors cursor-pointer"
              >
                {editingCat ? "Update Category" : "Create Category"}
              </button>
            </form>
          </div>
        )}

        {/* CONTENT TAB */}
        {tab === "content" && (
          <form
            onSubmit={handleSaveSiteContent}
            className="rounded-[28px] bg-[#ECE4D6]/70 border border-[#20201E]/15 p-6 sm:p-8 space-y-5 max-w-4xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold">
                Catalog & Editorial Copy
              </h2>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#455BFF] text-[#F6F1E8] px-5 py-2.5 text-sm font-semibold hover:bg-[#20201E] transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Save Content
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(
                [
                  ["brandName", "Brand Name"],
                  ["heroHeadline", "Hero Headline"],
                  ["heroPrimaryCta", "Primary CTA Label"],
                  ["heroSecondaryCta", "Secondary CTA Label"],
                  ["storyEyebrow", "Story Eyebrow"],
                  ["storyHeadline", "Story Headline"],
                  ["contactEmail", "Contact Email"],
                  ["contactPhone", "Contact Phone"],
                  ["showroomHours", "Showroom Hours"],
                  ["showroomAddress", "Showroom Address"],
                ] as const
              ).map(([field, label]) => (
                <div key={field}>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#20201E]/65 mb-1">
                    {label}
                  </label>
                  <input
                    type="text"
                    value={siteContent[field]}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, [field]: e.target.value })
                    }
                    className="w-full rounded-xl bg-[#F6F1E8] border border-[#20201E]/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
              ))}
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#20201E]/65 mb-1">
                Hero Supporting Copy
              </label>
              <textarea
                rows={2}
                value={siteContent.heroSubheadline}
                onChange={(e) =>
                  setSiteContent({ ...siteContent, heroSubheadline: e.target.value })
                }
                className="w-full rounded-xl bg-[#F6F1E8] border border-[#20201E]/15 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#20201E]/65 mb-1">
                Story Lead & Body
              </label>
              <textarea
                rows={2}
                value={siteContent.storyLead}
                onChange={(e) =>
                  setSiteContent({ ...siteContent, storyLead: e.target.value })
                }
                className="w-full rounded-xl bg-[#F6F1E8] border border-[#20201E]/15 px-3.5 py-2.5 text-sm mb-3"
              />
              <textarea
                rows={3}
                value={siteContent.storyBody}
                onChange={(e) =>
                  setSiteContent({ ...siteContent, storyBody: e.target.value })
                }
                className="w-full rounded-xl bg-[#F6F1E8] border border-[#20201E]/15 px-3.5 py-2.5 text-sm"
              />
            </div>
          </form>
        )}

        {/* INQUIRIES TAB */}
        {tab === "inquiries" && (
          <div className="space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-[28px] bg-[#ECE4D6]/60 border border-[#20201E]/15 p-10 text-center text-sm text-[#20201E]/70">
                No visitor inquiries submitted yet. Inquiries sent via the Contact
                section appear here in real time.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-[24px] bg-[#ECE4D6]/70 border border-[#20201E]/15 p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-0.5 font-mono text-[10px] font-bold uppercase ${
                          inq.status === "new"
                            ? "bg-[#D9F36A] text-[#20201E]"
                            : inq.status === "reviewed"
                              ? "bg-[#455BFF] text-[#F6F1E8]"
                              : "bg-[#20201E]/15 text-[#20201E]"
                        }`}
                      >
                        {inq.status}
                      </span>
                      {inq.productName && (
                        <span className="rounded-full bg-[#C8B8FF] px-3 py-0.5 font-mono text-[10px] font-bold">
                          Piece: {inq.productName}
                        </span>
                      )}
                      <span className="font-mono text-[11px] text-[#20201E]/55">
                        {new Date(inq.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold">{inq.subject}</h3>
                    <p className="text-xs font-mono text-[#20201E]/70">
                      From: {inq.name} ({inq.email})
                    </p>
                    <p className="text-sm text-[#20201E]/85 pt-1">{inq.message}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {(["new", "reviewed", "archived"] as const).map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => handleInquiryStatus(inq.id, status)}
                        className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase border cursor-pointer ${
                          inq.status === status
                            ? "bg-[#20201E] text-[#F6F1E8] border-[#20201E]"
                            : "bg-[#F6F1E8] border-[#20201E]/20"
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </main>

      {/* PRODUCT EDITOR MODAL */}
      {productEditorOpen && (
        <div className="fixed inset-0 z-[100] bg-[#20201E]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleSaveProduct}
            className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-[32px] bg-[#F6F1E8] border-2 border-[#20201E] p-6 sm:p-8 space-y-5 my-auto"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold">
                {editingProductId ? "Edit Furniture Piece" : "Add New Furniture Piece"}
              </h2>
              <button
                type="button"
                onClick={() => setProductEditorOpen(false)}
                className="h-9 w-9 rounded-full bg-[#ECE4D6] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[10px] uppercase mb-1">
                  Product Name
                </label>
                <input
                  type="text"
                  required
                  value={productDraft.name}
                  onChange={(e) =>
                    setProductDraft({ ...productDraft, name: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#ECE4D6] border border-[#20201E]/15 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase mb-1">
                  Category
                </label>
                <select
                  value={productDraft.categorySlug}
                  onChange={(e) => {
                    const cat = categories.find((c) => c.slug === e.target.value);
                    setProductDraft({
                      ...productDraft,
                      categorySlug: e.target.value,
                      categoryName: cat?.name || productDraft.categoryName,
                    });
                  }}
                  className="w-full rounded-xl bg-[#ECE4D6] border border-[#20201E]/15 px-3.5 py-2.5 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase mb-1">
                  Materiality
                </label>
                <input
                  type="text"
                  required
                  value={productDraft.material}
                  onChange={(e) =>
                    setProductDraft({ ...productDraft, material: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#ECE4D6] border border-[#20201E]/15 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase mb-1">
                  Dimensions
                </label>
                <input
                  type="text"
                  required
                  value={productDraft.dimensions}
                  onChange={(e) =>
                    setProductDraft({ ...productDraft, dimensions: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#ECE4D6] border border-[#20201E]/15 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase mb-1">
                  Weight
                </label>
                <input
                  type="text"
                  value={productDraft.weight}
                  onChange={(e) =>
                    setProductDraft({ ...productDraft, weight: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#ECE4D6] border border-[#20201E]/15 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase mb-1">
                  3D Geometry Study Shape
                </label>
                <select
                  value={productDraft.threeDShape}
                  onChange={(e) =>
                    setProductDraft({
                      ...productDraft,
                      threeDShape: e.target.value as ThreeDShape,
                    })
                  }
                  className="w-full rounded-xl bg-[#ECE4D6] border border-[#20201E]/15 px-3.5 py-2.5 text-sm"
                >
                  {(
                    ["sofa", "chair", "table", "lamp", "cabinet", "bed", "vessel", "desk"] as const
                  ).map((shape) => (
                    <option key={shape} value={shape}>
                      {shape}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase mb-1">
                Short Description
              </label>
              <textarea
                rows={2}
                required
                value={productDraft.shortDescription}
                onChange={(e) =>
                  setProductDraft({ ...productDraft, shortDescription: e.target.value })
                }
                className="w-full rounded-xl bg-[#ECE4D6] border border-[#20201E]/15 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase mb-1">
                Design Story
              </label>
              <textarea
                rows={3}
                required
                value={productDraft.designStory}
                onChange={(e) =>
                  setProductDraft({ ...productDraft, designStory: e.target.value })
                }
                className="w-full rounded-xl bg-[#ECE4D6] border border-[#20201E]/15 px-3.5 py-2.5 text-sm"
              />
            </div>

            {/* Image Upload & Gallery Paths */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="font-mono text-[10px] uppercase">
                  Product Photography ({productDraft.images.length})
                </label>
                <label className="inline-flex items-center gap-1.5 rounded-full bg-[#455BFF] text-[#F6F1E8] px-3.5 py-1.5 text-xs font-semibold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  {uploadingImage ? "Uploading..." : "Upload Image"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="space-y-2">
                {productDraft.images.map((imgUrl, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={imgUrl}
                      onChange={(e) => {
                        const next = [...productDraft.images];
                        next[idx] = e.target.value;
                        setProductDraft({ ...productDraft, images: next });
                      }}
                      className="flex-1 rounded-xl bg-[#ECE4D6] border border-[#20201E]/15 px-3 py-2 text-xs font-mono"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setProductDraft({
                          ...productDraft,
                          images: productDraft.images.filter((_, i) => i !== idx),
                        })
                      }
                      className="p-2 rounded-xl bg-[#ECE4D6] hover:bg-[#FF7849] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setProductDraft({
                      ...productDraft,
                      images: [...productDraft.images, "/images/sofa-sunlit-cream.jpg"],
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-mono text-[#455BFF] cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5" />
                  + Add image path row
                </button>
              </div>
            </div>

            {/* Color Options */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="font-mono text-[10px] uppercase">
                  Color Options
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setProductDraft({
                      ...productDraft,
                      colors: [
                        ...productDraft.colors,
                        { name: "New Finish", hex: "#455BFF", finish: "Matte" },
                      ],
                    })
                  }
                  className="text-xs font-mono text-[#455BFF] cursor-pointer"
                >
                  + Add Color
                </button>
              </div>

              {productDraft.colors.map((c: ColorOption, idx: number) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    placeholder="Name"
                    value={c.name}
                    onChange={(e) => {
                      const next = [...productDraft.colors];
                      next[idx] = { ...c, name: e.target.value };
                      setProductDraft({ ...productDraft, colors: next });
                    }}
                    className="col-span-5 rounded-xl bg-[#ECE4D6] px-3 py-2 text-xs"
                  />
                  <input
                    type="color"
                    value={c.hex}
                    onChange={(e) => {
                      const next = [...productDraft.colors];
                      next[idx] = { ...c, hex: e.target.value };
                      setProductDraft({ ...productDraft, colors: next });
                    }}
                    className="col-span-2 h-9 w-full rounded-xl cursor-pointer"
                  />
                  <input
                    type="text"
                    placeholder="Finish"
                    value={c.finish}
                    onChange={(e) => {
                      const next = [...productDraft.colors];
                      next[idx] = { ...c, finish: e.target.value };
                      setProductDraft({ ...productDraft, colors: next });
                    }}
                    className="col-span-4 rounded-xl bg-[#ECE4D6] px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setProductDraft({
                        ...productDraft,
                        colors: productDraft.colors.filter((_, i) => i !== idx),
                      })
                    }
                    className="col-span-1 p-2 rounded-xl hover:bg-[#FF7849] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Specifications */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="font-mono text-[10px] uppercase">
                  Technical Specifications
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setProductDraft({
                      ...productDraft,
                      specs: [...productDraft.specs, { label: "", value: "" }],
                    })
                  }
                  className="text-xs font-mono text-[#455BFF] cursor-pointer"
                >
                  + Add Spec
                </button>
              </div>
              {productDraft.specs.map((s: ProductSpec, idx: number) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    placeholder="Spec Label"
                    value={s.label}
                    onChange={(e) => {
                      const next = [...productDraft.specs];
                      next[idx] = { ...s, label: e.target.value };
                      setProductDraft({ ...productDraft, specs: next });
                    }}
                    className="col-span-5 rounded-xl bg-[#ECE4D6] px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Spec Value"
                    value={s.value}
                    onChange={(e) => {
                      const next = [...productDraft.specs];
                      next[idx] = { ...s, value: e.target.value };
                      setProductDraft({ ...productDraft, specs: next });
                    }}
                    className="col-span-6 rounded-xl bg-[#ECE4D6] px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setProductDraft({
                        ...productDraft,
                        specs: productDraft.specs.filter((_, i) => i !== idx),
                      })
                    }
                    className="col-span-1 p-2 rounded-xl hover:bg-[#FF7849] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#20201E]/12">
              <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={productDraft.featured}
                  onChange={(e) =>
                    setProductDraft({ ...productDraft, featured: e.target.checked })
                  }
                />
                Feature in Editorial Magazine Section
              </label>

              <button
                type="submit"
                disabled={savingProduct}
                className="inline-flex items-center gap-2 rounded-full bg-[#20201E] text-[#F6F1E8] px-6 py-3 text-sm font-semibold hover:bg-[#455BFF] transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" />
                {savingProduct ? "Saving..." : "Save Product"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
