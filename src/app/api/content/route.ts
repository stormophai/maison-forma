import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCatalogData, updateSiteContent } from "@/lib/db";

const contentSchema = z.object({
  brandName: z.string().min(2),
  heroHeadline: z.string().min(4),
  heroSubheadline: z.string().min(8),
  heroPrimaryCta: z.string().min(2),
  heroSecondaryCta: z.string().min(2),
  storyEyebrow: z.string().min(2),
  storyHeadline: z.string().min(4),
  storyLead: z.string().min(8),
  storyBody: z.string().min(8),
  contactEmail: z.string().email(),
  contactPhone: z.string().min(4),
  showroomHours: z.string().min(2),
  showroomAddress: z.string().min(4),
  instagramUrl: z.string().url(),
  pinterestUrl: z.string().url(),
  behanceUrl: z.string().url(),
});

export async function GET() {
  const { data } = await getCatalogData();
  return NextResponse.json({ siteContent: data.siteContent });
}

export async function PATCH(request: NextRequest) {
  const auth = await isAdminAuthenticated();
  if (!auth.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = contentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }
    const saved = await updateSiteContent(parsed.data);
    return NextResponse.json({ siteContent: saved });
  } catch (error) {
    console.error("PATCH /api/content failed:", error);
    return NextResponse.json({ error: "Failed to update content" }, { status: 500 });
  }
}
