"use client";

import { MainSidebar } from "@/components/layout/main-sidebar";
import { TopBar } from "@/components/layout/top-bar";
import { Sidebar, SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <MainSidebar />
        <div className="flex-1 flex flex-col">
          <TopBar />
          <SidebarInset className="p-4 md:p-8 pt-0 md:pt-0">
            {children}
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
