import React, { Suspense } from "react";
import { connection } from "next/server";
import { ShowroomClient } from "@/components/ShowroomClient";
import { getCatalogData } from "@/lib/db";

async function ShowroomLoader() {
  await connection();
  const { data } = await getCatalogData();
  return (
    <ShowroomClient
      initialCategories={data.categories}
      initialProducts={data.products}
      initialContent={data.siteContent}
    />
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F6F1E8] flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="h-10 w-10 mx-auto rounded-full bg-[#455BFF] animate-pulse" />
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#20201E]/70">
              Loading Maison Forma Showroom...
            </p>
          </div>
        </div>
      }
    >
      <ShowroomLoader />
    </Suspense>
  );
}
