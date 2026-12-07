import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getExpectedAdminPassword,
} from "@/lib/auth";
import { getSupabasePublicClient, isSupabaseConfigured } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    const email = (body.email || "curator@maisonforma.studio").trim();
    const password = (body.password || "").trim();

    if (!password) {
      return NextResponse.json(
        { error: "Password is required" },
        { status: 400 }
      );
    }

    let authenticated = false;

    // Optional Supabase Auth verification if configured and email provided
    if (isSupabaseConfigured() && body.email) {
      const sb = getSupabasePublicClient();
      if (sb) {
        const { data, error } = await sb.auth.signInWithPassword({
          email,
          password,
        });
        if (!error && data.user) {
          authenticated = true;
        }
      }
    }

    if (!authenticated && password === getExpectedAdminPassword()) {
      authenticated = true;
    }

    if (!authenticated) {
      return NextResponse.json(
        { error: "Invalid studio credentials" },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken(email);
    const response = NextResponse.json({ authenticated: true, email });
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
