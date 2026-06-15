"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  FileCode,
  BookOpen,
  Settings,
  ChevronLeft,
  Search,
  User,
  LogOut,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/common/logo";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/demo", icon: LayoutDashboard },
  { label: "Proposals", href: "/demo/proposals", icon: FileText },
  { label: "Templates", href: "/demo/templates", icon: FileCode },
  { label: "Knowledge Base", href: "/demo/knowledge-base", icon: BookOpen },
  { label: "Settings", href: "/demo/settings", icon: Settings },
] as const;

function DemoSidebarContent({ isCollapsed }: { isCollapsed: boolean }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-1 flex-col">
      <nav className="flex-1 space-y-1 px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.href === "/demo"
            ? pathname === "/demo"
            : pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-surface-strong hover:text-ink",
                isCollapsed ? "justify-center px-2" : "gap-3"
              )}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span
                className={cn(
                  "overflow-hidden whitespace-nowrap transition-all duration-300",
                  isCollapsed
                    ? "max-w-0 opacity-0"
                    : "max-w-[200px] opacity-100 delay-300"
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function DemoSidebar({
  isCollapsed,
  onToggleCollapse,
}: {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}) {
  return (
    <aside
      className={cn(
        "hidden lg:flex lg:flex-col",
        "fixed left-0 top-0 z-30 h-full border-r border-hairline bg-canvas transition-all duration-300",
        isCollapsed ? "w-[72px]" : "w-[240px]"
      )}
    >
      <div
        className={cn(
          "flex h-16 items-center border-b border-hairline px-4",
          isCollapsed && "justify-center px-2"
        )}
      >
        {!isCollapsed && <Logo />}
        <button
          onClick={onToggleCollapse}
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-strong hover:text-ink",
            isCollapsed ? "ml-0" : "ml-auto"
          )}
        >
          <ChevronLeft
            className={cn("h-4 w-4 transition-transform", isCollapsed && "rotate-180")}
          />
        </button>
      </div>
      <DemoSidebarContent isCollapsed={isCollapsed} />
    </aside>
  );
}

export function DemoShell({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-surface-soft">
      {/* Sidebar */}
      <DemoSidebar
        isCollapsed={isCollapsed}
        onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
      />

      {/* Main content area — offset adjusts smoothly with sidebar */}
      <div
        className={cn(
          "transition-all duration-300 ease-in-out",
          isCollapsed ? "lg:ml-[72px]" : "lg:ml-[240px]"
        )}
      >
        {/* Top navbar — fixed on mobile, sticky on desktop */}
        <header className="fixed top-0 left-0 right-0 z-20 flex h-16 items-center justify-between border-b border-hairline bg-canvas px-6 lg:sticky lg:left-auto">
          <div className="flex items-center gap-3">
            <Logo size="sm" showDot={false} />
          </div>

          {/* Search field — hidden on mobile */}
          <div className="hidden lg:relative lg:flex lg:flex-1 lg:max-w-md lg:mx-6">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-text" />
            <input
              type="text"
              placeholder="Search proposals, templates..."
              className="h-10 w-full rounded-pill bg-surface-strong pl-10 pr-4 text-sm text-ink placeholder:text-muted-text focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Demo user avatar — dropdown with profile menu */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-ink hover:bg-surface-strong transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/20">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
                DA
              </div>
              <span className="hidden sm:inline">Demo Admin</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-3 py-2">
                <p className="text-sm font-medium text-ink">Demo Admin</p>
                <p className="text-xs text-muted-text">demoAdmin@org.com</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push("/demo/settings")}>
                <Settings className="h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push("/")}>
                <LogOut className="h-4 w-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        {/* Page content — pad for fixed header on mobile */}
        <main className="p-0 lg:pb-0 pb-20">{children}</main>
      </div>

      {/* Mobile bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-hairline bg-canvas px-2 py-2 lg:hidden">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.href === "/demo"
            ? pathname === "/demo"
            : pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-ink"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="truncate max-w-[64px]">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Spacer for mobile bottom nav */}
      <div className="h-[68px] lg:hidden" />
    </div>
  );
}