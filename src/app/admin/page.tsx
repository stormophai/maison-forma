import React, { Suspense } from "react";
import { connection } from "next/server";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import {
  isAdminAuthenticated,
  isUsingDefaultAdminPassword,
} from "@/lib/auth";
import { getCatalogData } from "@/lib/db";
import { isSupabaseConfigured } from "@/lib/supabase";

async function AdminLoader() {
  await connection();
  const [auth, catalogResult] = await Promise.all([
    isAdminAuthenticated(),
    getCatalogData(),
  ]);

  return (
    <AdminDashboardClient
      initialAuthenticated={auth.authenticated}
      initialEmail={auth.email ?? null}
      supabaseConfigured={isSupabaseConfigured()}
      usingDefaultPassword={isUsingDefaultAdminPassword()}
      storageMode={catalogResult.storageMode}
      initialCategories={catalogResult.data.categories}
      initialProducts={catalogResult.data.products}
      initialInquiries={auth.authenticated ? catalogResult.data.inquiries : []}
      initialContent={catalogResult.data.siteContent}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F6F1E8] flex items-center justify-center font-mono text-xs uppercase tracking-widest">
          Loading Studio Admin...
        </div>
      }
    >
      <AdminLoader />
    </Suspense>
  );
}
