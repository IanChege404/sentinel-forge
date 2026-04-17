"use client";

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import {
  LayoutGrid,
  PlusCircle,
  Shield,
  FileText,
  Settings,
  User,
  PanelLeft,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Button } from "../ui/button";

const navItems = [
  { href: "/dashboard", icon: LayoutGrid, label: "Dashboard" },
  // { href: "/scan/new", icon: PlusCircle, label: "New Scan" },
  { href: "/scans", icon: Shield, label: "Scans" },
  { href: "/reports", icon: FileText, label: "Reports" },
];

export function MainSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      className="border-r border-border-subtle"
      collapsible="icon"
      variant="sidebar"
    >
      <SidebarHeader className="p-4">
        <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center font-bold font-headline text-lg text-primary-foreground">
                SF
            </div>
            <span className="font-headline font-semibold text-lg text-text-primary group-data-[collapsible=icon]:hidden">
                SentinelForge
            </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2 space-y-2">
        <div className="px-2 group-data-[collapsible=icon]:hidden">
          <div className="p-3 rounded-lg bg-inset border border-border-subtle">
              <div className="flex items-center gap-2 text-xs font-semibold text-text-secondary">
                  <div className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </div>
                  <span>AMD MI300X Enabled</span>
              </div>
          </div>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === "/settings"}
              tooltip="Settings"
            >
              <Link href="/settings">
                <Settings />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarSeparator className="my-1"/>
          <SidebarMenuItem>
             <SidebarMenuButton asChild tooltip="User Profile" size="lg">
                <Link href="/settings">
                    <User className="group-data-[collapsible=icon]:hidden"/>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Image
                                src="https://picsum.photos/seed/42/40/40"
                                alt="User avatar"
                                width={40}
                                height={40}
                                className="rounded-full"
                                data-ai-hint="user avatar"
                            />
                        </div>
                        <div className="flex flex-col text-left group-data-[collapsible=icon]:hidden">
                            <span className="text-sm font-medium text-text-primary">Alex Mercer</span>
                            <span className="text-xs text-text-tertiary">Security Engineer</span>
                        </div>
                    </div>
                </Link>
             </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
