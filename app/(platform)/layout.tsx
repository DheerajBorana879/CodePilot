import Link from "next/link";
import { Suspense, type ReactNode } from "react";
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
 * Remains a Server Component while delegating route-aware active styling
 * and mobile drawer interactivity to focused Client Components wrapped in Suspense.
 */
export default function PlatformLayout({ children }: PlatformLayoutProps) {
  const workspaceHeader = (
    <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <Suspense
          fallback={<div className="h-9 w-9 lg:hidden" aria-hidden="true" />}
        >
          <MobileSidebar />
        </Suspense>

        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-md text-base font-semibold tracking-tight text-zinc-900 transition-colors hover:text-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 lg:hidden dark:text-zinc-50 dark:hover:text-zinc-300 dark:focus-visible:ring-zinc-100"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-xs font-bold text-white dark:bg-zinc-50 dark:text-zinc-900"
          >
            CP
          </span>
          <span className="truncate">CodePilot</span>
        </Link>

        <span
          aria-hidden="true"
          className="text-zinc-300 lg:hidden dark:text-zinc-700"
        >
          /
        </span>

        <span className="truncate text-sm font-medium text-zinc-600 dark:text-zinc-400">
          Workspace
        </span>
      </div>

      <Link
        href="/"
        className="shrink-0 rounded-md px-2.5 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
      >
        Home
      </Link>
    </div>
  );

  return (
    <PlatformShell
      sidebar={
        <Suspense fallback={<SidebarFallback />}>
          <Sidebar />
        </Suspense>
      }
      header={workspaceHeader}
    >
      {children}
    </PlatformShell>
  );
}
