import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppHeader } from "@/components/layout/app-header";
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { createClient } from "@/lib/supabase/server";

/**
 * Dashboard layout – Server Component.
 * Wraps all (dashboard) routes with the sidebar + header + main layout.
 */
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <SidebarProvider
      style={{ "--sidebar-width": "19rem" } as React.CSSProperties}
    >
      <AppSidebar />
      <SidebarInset>
        <AppHeader
          user={{
            name: user?.user_metadata?.full_name || "Người dùng",
            email: user?.email || "",
            avatarUrl: user?.user_metadata?.avatar_url,
          }}
        />
        <main className="flex flex-1 flex-col gap-4 p-4 pt-0">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
