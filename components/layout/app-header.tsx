"use client";

/**
 * AppHeader – Client Component.
 * Requires "use client" for:
 * - SidebarTrigger (uses useSidebar context hook)
 * - DropdownMenu (interactive state)
 */
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bell, LogOut, Settings, User } from "lucide-react";
import { logout } from "@/app/(auth)/actions";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface AppHeaderProps {
  /** Page title displayed in the breadcrumb area */
  title?: string;
  /** Authenticated user info */
  user?: {
    name: string;
    email: string;
    avatarUrl?: string;
  };
}

// ---------------------------------------------------------------------------
// Sub-component: User Account Menu
// ---------------------------------------------------------------------------
function UserAccountMenu({
  user,
}: {
  user: NonNullable<AppHeaderProps["user"]>;
}) {
  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="relative h-9 w-9 rounded-full p-0 hover:ring-2 hover:ring-white/20 transition-all"
        >
          <Avatar className="h-9 w-9">
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground text-xs font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="w-60 bg-transparent backdrop-blur-xl border border-white/10"
        align="end"
        sideOffset={8}
      >
        {/* User info */}
        <DropdownMenuLabel className="font-normal">
          <div className="flex items-center gap-3 py-1">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.avatarUrl} alt={user.name} />
              <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground text-xs font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-medium truncate">{user.name}</span>
              <span className="text-xs text-muted-foreground truncate">
                {user.email}
              </span>
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="bg-white/10" />

        <DropdownMenuGroup>
          <DropdownMenuItem className="cursor-pointer hover:bg-white/5 focus:bg-white/5">
            <User className="mr-2 h-4 w-4" />
            <span>Hồ sơ</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer hover:bg-white/5 focus:bg-white/5">
            <Settings className="mr-2 h-4 w-4" />
            <span>Cài đặt</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="bg-white/10" />

        <DropdownMenuItem 
          className="cursor-pointer text-destructive hover:bg-white/5 focus:bg-white/5 focus:text-destructive"
          onClick={() => logout()}
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Đăng xuất</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// ---------------------------------------------------------------------------
// AppHeader
// ---------------------------------------------------------------------------
export function AppHeader({ title, user }: AppHeaderProps) {
  const defaultUser = user ?? {
    name: "Người dùng",
    email: "user@vinafin.app",
  };

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 px-4">
      {/* Left: sidebar trigger + title */}
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="h-4 bg-white/20" />
        {title && (
          <span className="text-sm font-medium text-foreground truncate">
            {title}
          </span>
        )}
      </div>

      {/* Right: notifications + account */}
      <div className="flex items-center gap-2">
        {/* Notification bell */}
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 hover:bg-white/5 transition-all relative"
          aria-label="Thông báo"
        >
          <Bell className="h-4 w-4" />
          {/* Unread badge – wire up to real data later */}
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
        </Button>

        <UserAccountMenu user={defaultUser} />
      </div>
    </header>
  );
}
