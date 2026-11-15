// "/war/admin" — Max only: give war accounts their role (what they can do) and badge (what people see).
// The check happens here, on the server, every visit. Nobody else can open it, mods and techs included.
import type { Metadata } from "next";
import { Suspense } from "react";
import { WarHeader, WarFooter } from "@/components/war/WarHeader";
import { WarStaffPanel } from "@/components/war/admin/WarStaffPanel";
import { requireAdmin } from "@/lib/session";

export const metadata: Metadata = { title: "Faction War — Admin", robots: { index: false } };

export default function WarAdminPage() {
  return (
    <>
      <WarHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        <Suspense fallback={<p className="text-muted">Checking who you are…</p>}>
          <Dashboard />
        </Suspense>
      </main>
      <WarFooter />
    </>
  );
}

async function Dashboard() {
  await requireAdmin(); // not logged in → the war login; logged in but not Max → the war's front page
  return (
    <>
      <h1 className="font-stone mb-6 text-3xl">Admin</h1>
      <WarStaffPanel />
    </>
  );
}
