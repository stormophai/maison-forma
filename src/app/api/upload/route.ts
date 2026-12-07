import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSupabaseAdminClient, isSupabaseConfigured } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  const auth = await isAdminAuthenticated();
  if (!auth.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided" }, { status: 400 });
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/avif"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WebP, or AVIF images are supported" },
        { status: 400 }
      );
    }

    if (file.size > 8 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Image must be 8 MB or smaller" },
        { status: 400 }
      );
    }

    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const safeName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    if (isSupabaseConfigured()) {
      const sb = getSupabaseAdminClient();
      if (sb) {
        const { data, error } = await sb.storage
          .from("catalog-images")
          .upload(`products/${safeName}`, buffer, {
            contentType: file.type,
            upsert: false,
          });

        if (!error && data) {
          const { data: pub } = sb.storage
            .from("catalog-images")
            .getPublicUrl(data.path);
          return NextResponse.json({ url: pub.publicUrl, storage: "supabase" });
        }
      }
    }

    if (process.env.VERCEL) {
      if (file.size > 1.5 * 1024 * 1024) {
        return NextResponse.json(
          {
            error:
              "On Vercel without Supabase Storage, uploaded images must be under 1.5 MB. Connect Supabase Storage for larger uploads.",
          },
          { status: 400 }
        );
      }
      const dataUrl = `data:${file.type};base64,${buffer.toString("base64")}`;
      return NextResponse.json({ url: dataUrl, storage: "inline-data-url" });
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, safeName), buffer);

    return NextResponse.json({
      url: `/uploads/${safeName}`,
      storage: "local",
    });
  } catch (error) {
    console.error("POST /api/upload failed:", error);
    return NextResponse.json({ error: "Image upload failed" }, { status: 500 });
  }
}
