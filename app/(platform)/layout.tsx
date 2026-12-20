import Link from "next/link";
import type { ReactNode } from "react";
import { PlatformShell } from "@/components/layout/PlatformShell";

interface PlatformLayoutProps {
  children: ReactNode;
}

/**
 * Nested layout for all routes inside the `(platform)` route group.
 * Keeps the Root Layout mounted while giving workspace pages a shared shell.
 */
export default function PlatformLayout({ children }: PlatformLayoutProps) {
  const minimalHeader = (
    <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-md text-base font-semibold tracking-tight text-zinc-900 transition-colors hover:text-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:text-zinc-50 dark:hover:text-zinc-300 dark:focus-visible:ring-zinc-100"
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
          className="text-zinc-300 dark:text-zinc-700"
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

  return <PlatformShell header={minimalHeader}>{children}</PlatformShell>;
}
