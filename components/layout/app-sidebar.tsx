"use client";

/**
 * AppSidebar – Client Component.
 */
import * as React from "react";
import { 
  GalleryVerticalEnd, 
  LayoutDashboard, 
  ArrowRightLeft, 
  Wallet, 
  Link as LinkIcon, 
  LineChart, 
  Settings,
  CreditCard
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { BorderBeam } from "@/components/magicui/border-beam";
import { AuroraText } from "@/components/magicui/aurora-text";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const navItems = [
  {
    title: "Tổng quan",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Giao dịch",
    url: "/transactions",
    icon: ArrowRightLeft,
  },
  {
    title: "Ngân sách & Hóa đơn",
    url: "/bills",
    icon: Wallet,
  },
  {
    title: "Tài khoản liên kết",
    url: "/accounts",
    icon: LinkIcon,
  },
  {
    title: "Thẻ tín dụng",
    url: "/cards",
    icon: CreditCard,
  },
  {
    title: "Báo cáo phân tích",
    url: "/analytics",
    icon: LineChart,
  },
  {
    title: "Cài đặt",
    url: "/settings",
    icon: Settings,
  },
];

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();

  return (
    <Sidebar
      className="border-r border-white/10 bg-slate-950/40 backdrop-blur-2xl text-foreground shadow-[1_0_30px_rgba(0,0,0,0.5)] overflow-hidden"
      variant="floating"
      {...props}
    >
      <BorderBeam size={200} duration={10} delay={0} colorFrom="#22d3ee" colorTo="#d946ef" className="opacity-40" />

      {/* Decorative background gradients */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-full h-64 bg-gradient-to-tl from-emerald-500/10 to-blue-500/10 blur-3xl pointer-events-none" />

      <SidebarHeader className="pt-6 pb-4 px-4 z-10">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild className="hover:bg-white/5 bg-white/[0.02] border border-white/5 rounded-2xl transition-all duration-300 h-14">
              <Link href="/dashboard" className="flex items-center gap-3">
                <div className="flex aspect-square size-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 text-white shadow-[0_0_15px_rgba(34,211,238,0.4)] relative overflow-hidden group">
                  <div className="absolute inset-0 bg-white/20 blur-md group-hover:scale-150 transition-transform duration-500"></div>
                  <GalleryVerticalEnd className="size-5 relative z-10" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-bold text-lg tracking-wide">
                    <AuroraText colors={["#22d3ee", "#d946ef", "#818cf8"]}>VinaFin</AuroraText>
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">Tài chính thông minh</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="px-3 z-10 mt-2">
        <SidebarGroup>
          <SidebarMenu className="gap-2.5">
            {navItems.map((item) => {
              const isActive = pathname === item.url || (pathname === '/' && item.url === '/dashboard');
              const Icon = item.icon;
              
              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className={cn(
                      "relative group flex items-center gap-3 px-3 py-5 rounded-xl transition-all duration-300 overflow-hidden",
                      isActive 
                        ? "bg-white/[0.08] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_4px_12px_rgba(0,0,0,0.2)]" 
                        : "bg-transparent border border-transparent hover:bg-white/[0.04] hover:border-white/5"
                    )}
                  >
                    <Link href={item.url} className="w-full h-full flex items-center">
                      {isActive && (
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-50" />
                      )}
                      
                      <Icon className={cn(
                        "size-[18px] shrink-0 transition-all duration-300 z-10",
                        isActive ? "text-cyan-400 scale-110" : "text-slate-400 group-hover:text-slate-200 group-hover:scale-110"
                      )} />
                      
                      <span className={cn(
                        "font-medium tracking-wide transition-all duration-300 z-10 flex-1 text-sm ml-2",
                        isActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                      )}>
                        {isActive ? <AuroraText colors={["#22d3ee", "#d946ef", "#818cf8"]}>{item.title}</AuroraText> : item.title}
                      </span>
                      
                      {isActive && (
                        <div className="absolute right-3 w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)] z-10" />
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

