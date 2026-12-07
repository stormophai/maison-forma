import { NextResponse } from "next/server";
import {
  isAdminAuthenticated,
  isUsingDefaultAdminPassword,
} from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  const session = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated: session.authenticated,
    email: session.email ?? null,
    supabaseConfigured: isSupabaseConfigured(),
    usingDefaultPassword: isUsingDefaultAdminPassword(),
  });
}
