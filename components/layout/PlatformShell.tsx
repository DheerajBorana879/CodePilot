import type { ReactNode } from "react";

export interface PlatformShellProps {
  /** Optional sidebar slot for platform navigation. */
  sidebar?: ReactNode;
  /** Optional top header bar slot rendered above the main page content. */
  header?: ReactNode;
  /** Active route page content rendered inside the main workspace area. */
  children: ReactNode;
  /** Optional extra Tailwind classes for the outer shell container. */
  className?: string;
}

/**
 * Reusable application shell for all CodePilot workspace routes.
 * Uses `overflow-x-clip` instead of `overflow-x-hidden` so sticky desktop
 * sidebars and headers work without creating a blocking scroll ancestor.
 */
export function PlatformShell({
  sidebar,
  header,
  children,
  className,
}: PlatformShellProps) {
  const containerClasses = [
    "flex min-h-screen w-full overflow-x-clip bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={containerClasses}>
      {sidebar ? (
        <aside className="hidden w-64 shrink-0 border-r border-zinc-200 bg-white lg:sticky lg:top-0 lg:block lg:h-screen lg:overflow-y-auto dark:border-zinc-800 dark:bg-zinc-950">
          {sidebar}
        </aside>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        {header ? (
          <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90">
            {header}
          </header>
        ) : null}

        <main className="flex-1">
          <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
