import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { addInquiry, getCatalogData, updateInquiryStatus } from "@/lib/db";
import { Inquiry } from "@/types/catalog";

const inquirySchema = z.object({
  name: z.string().min(2, "Please provide your name"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Please provide a brief subject"),
  message: z.string().min(10, "Please share a few details about your inquiry"),
  productSlug: z.string().optional(),
  productName: z.string().optional(),
});

export async function GET() {
  const auth = await isAdminAuthenticated();
  if (!auth.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { data } = await getCatalogData();
  return NextResponse.json({ inquiries: data.inquiries });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check your inquiry fields", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const inquiry: Inquiry = {
      id: `inq-${crypto.randomUUID().slice(0, 8)}`,
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject,
      message: parsed.data.message,
      productSlug: parsed.data.productSlug,
      productName: parsed.data.productName,
      status: "new",
      createdAt: new Date().toISOString(),
    };

    const saved = await addInquiry(inquiry);
    return NextResponse.json({ inquiry: saved }, { status: 201 });
  } catch (error) {
    console.error("POST /api/inquiries failed:", error);
    return NextResponse.json(
      { error: "Unable to record your inquiry right now" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const auth = await isAdminAuthenticated();
  if (!auth.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      id?: string;
      status?: Inquiry["status"];
    };
    if (!body.id || !body.status) {
      return NextResponse.json({ error: "Missing id or status" }, { status: 400 });
    }
    const ok = await updateInquiryStatus(body.id, body.status);
    if (!ok) {
      return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to update inquiry" }, { status: 500 });
  }
}
