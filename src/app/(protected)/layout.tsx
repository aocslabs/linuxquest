import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Providers } from "@/app/providers";
import { DI_WEB } from "@/lib/situs";
import { Navbar } from "@/components/layout/Navbar";
import { AreaList } from "@/components/layout/Sidebar";
import { BadgeEvaluator } from "@/components/badge-evaluator";

export const metadata: Metadata = { robots: { index: false, follow: false } };

// Wraps all game pages: Navbar on top, area sidebar (desktop) / collapsible (mobile).
export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  if (DI_WEB) redirect("/#pasang"); // petualangannya hanya di komputer pemain
  return (
    <Providers>
    <div className="flex-1 flex flex-col">
      <BadgeEvaluator />
      <Navbar />
      <details className="md:hidden border-b-2 border-black">
        <summary className="cursor-pointer px-4 py-2 font-head">Area</summary>
        <div className="p-3">
          <AreaList />
        </div>
      </details>
      <div className="flex flex-1 min-h-0">
        <aside className="hidden md:block w-60 shrink-0 border-r-2 border-black bg-[#e0e7ff] p-3 overflow-y-auto">
          <AreaList />
        </aside>
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
    </Providers>
  );
}
