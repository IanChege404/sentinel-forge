"use client";
import {
  Bell,
  ChevronRight,
  Search,
  PanelLeft,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSidebar } from "@/components/ui/sidebar";
import Link from "next/link";

function Breadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="flex items-center text-sm">
      <Link
        href="/dashboard"
        className="text-text-tertiary hover:text-text-primary transition-colors"
      >
        SentinelForge
      </Link>
      {segments.map((segment, index) => {
        const href = "/" + segments.slice(0, index + 1).join("/");
        const isLast = index === segments.length - 1;
        return (
          <span key={href} className="flex items-center">
            <ChevronRight className="w-4 h-4 mx-1 text-text-tertiary" />
            <Link
              href={href}
              className={cn(
                "capitalize transition-colors",
                isLast
                  ? "text-text-primary font-medium"
                  : "text-text-tertiary hover:text-text-primary"
              )}
            >
              {segment.replace(/-/g, " ")}
            </Link>
          </span>
        );
      })}
    </nav>
  );
}

export function TopBar() {
  const { toggleSidebar } = useSidebar();
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border-subtle bg-surface/80 px-4 backdrop-blur-sm sm:gap-4 sm:px-6">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleSidebar}
        className="h-11 w-11 md:hidden"
      >
        <PanelLeft className="h-5 w-5" />
        <span className="sr-only">Toggle Sidebar</span>
      </Button>
      
      <div className="hidden md:block">
        <Breadcrumb />
      </div>

      <div className="flex-1" />

      <div className="relative ml-auto hidden flex-1 sm:block md:grow-0">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-text-tertiary" />
        <Input
          type="search"
          placeholder="Search..."
          className="w-full rounded-lg bg-inset pl-8 md:w-[200px] lg:w-[320px] border-border-strong focus:border-primary"
        />
      </div>
      <Button variant="ghost" size="icon" className="h-11 w-11 rounded-full">
        <Bell className="h-5 w-5 text-text-secondary" />
        <span className="sr-only">Toggle notifications</span>
      </Button>
    </header>
  );
}
