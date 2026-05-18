import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard – VinaFin",
};

/**
 * Dashboard page – Server Component.
 * Rendered inside (dashboard)/layout.tsx which provides the sidebar + header.
 */
export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4">
      {/* Summary cards row */}
      <div className="grid auto-rows-min gap-4 md:grid-cols-3">
        <div className="aspect-video rounded-xl bg-transparent backdrop-blur-md border border-white/10" />
        <div className="aspect-video rounded-xl bg-transparent backdrop-blur-md border border-white/10" />
        <div className="aspect-video rounded-xl bg-transparent backdrop-blur-md border border-white/10" />
      </div>

      {/* Main content area */}
      <div className="min-h-[60vh] flex-1 rounded-xl bg-transparent backdrop-blur-md border border-white/10" />
    </div>
  );
}