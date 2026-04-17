"use client";

import { MainSidebar } from "@/components/layout/main-sidebar";
import { TopBar } from "@/components/layout/top-bar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full overflow-x-hidden">
        <MainSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar />
          <SidebarInset className="min-w-0 p-4 pt-0 md:p-8 md:pt-0">
            {children}
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
