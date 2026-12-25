import { Suspense, type ReactNode } from "react";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { MobileSidebar } from "@/components/layout/MobileSidebar";
import { PlatformShell } from "@/components/layout/PlatformShell";
import { Sidebar } from "@/components/layout/Sidebar";

interface PlatformLayoutProps {
  children: ReactNode;
}

function SidebarFallback() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col gap-6 px-4 py-5">
      <div className="h-8 w-32 rounded-md bg-zinc-100 dark:bg-zinc-900" />
      <div className="flex flex-col gap-2">
        <div className="h-9 rounded-lg bg-zinc-100 dark:bg-zinc-900" />
        <div className="h-9 rounded-lg bg-zinc-100/70 dark:bg-zinc-900/70" />
        <div className="h-9 rounded-lg bg-zinc-100/70 dark:bg-zinc-900/70" />
        <div className="h-9 rounded-lg bg-zinc-100/70 dark:bg-zinc-900/70" />
        <div className="h-9 rounded-lg bg-zinc-100/70 dark:bg-zinc-900/70" />
        <div className="h-9 rounded-lg bg-zinc-100/70 dark:bg-zinc-900/70" />
      </div>
    </div>
  );
}

/**
 * Nested layout for all routes inside the `(platform)` route group.
 * Remains a Server Component while delegating route-aware active styling,
 * breadcrumbs, mobile drawer, and profile dropdown interactivity to focused
 * Client Components wrapped in Suspense where pathname hooks are used.
 */
export default function PlatformLayout({ children }: PlatformLayoutProps) {
  return (
    <PlatformShell
      sidebar={
        <Suspense fallback={<SidebarFallback />}>
          <Sidebar />
        </Suspense>
      }
      header={
        <DashboardHeader
          leftSlot={
            <Suspense
              fallback={<div className="h-9 w-9 lg:hidden" aria-hidden="true" />}
            >
              <MobileSidebar />
            </Suspense>
          }
        />
      }
    >
      {children}
    </PlatformShell>
  );
}
