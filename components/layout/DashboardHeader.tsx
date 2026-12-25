import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { HeaderBreadcrumbs } from "@/components/layout/HeaderBreadcrumbs";
import { ProfileMenu } from "@/components/layout/ProfileMenu";
import { Button } from "@/components/ui/Button";
import type { BreadcrumbItem, HeaderUserDisplay } from "@/types/navigation";

export interface DashboardHeaderProps {
  /** Optional leading slot (for example, MobileSidebar trigger wrapped in Suspense). */
  leftSlot?: ReactNode;
  /** Optional explicit breadcrumbs; defaults to pathname-derived breadcrumbs. */
  breadcrumbs?: BreadcrumbItem[];
  /** Greeting text displayed beneath the breadcrumb on `sm+` viewports. */
  welcomeMessage?: string;
  /** Whether to display the welcome message. Defaults to true. */
  showWelcome?: boolean;
  /** Display-only placeholder user metadata until authentication is implemented. */
  userDisplay?: HeaderUserDisplay;
  /** Optional extra Tailwind classes for the header inner flex container. */
  className?: string;
}

function BreadcrumbFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-5 items-center gap-1.5"
    >
      <div className="hidden h-3.5 w-16 rounded bg-zinc-200 sm:block dark:bg-zinc-800" />
      <div className="hidden h-3.5 w-2 rounded bg-zinc-100 sm:block dark:bg-zinc-900" />
      <div className="h-3.5 w-20 rounded bg-zinc-200 dark:bg-zinc-800" />
    </div>
  );
}

function StaticBreadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex min-w-0 items-center gap-1.5 text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li
              key={`${item.label}-${index}`}
              className={[
                "min-w-0 items-center gap-1.5",
                isLast ? "flex" : "hidden sm:flex",
              ].join(" ")}
            >
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  className="select-none text-zinc-300 dark:text-zinc-700"
                >
                  /
                </span>
              ) : null}

              {isLast ? (
                <span
                  aria-current="page"
                  className="truncate font-semibold text-zinc-900 dark:text-zinc-50"
                >
                  {item.label}
                </span>
              ) : item.href ? (
                <Link
                  href={item.href}
                  className="truncate rounded-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:text-zinc-400 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="truncate font-medium text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function BellIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4.5 w-4.5 shrink-0"
    >
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

/**
 * Reusable responsive header bar for workspace routes.
 * Renders a `<div>` (not `<header>`) because `PlatformShell` owns the outer `<header>` landmark.
 * Remains a Server Component by delegating pathname breadcrumbs and dropdown state to focused Client Components.
 */
export function DashboardHeader({
  leftSlot,
  breadcrumbs,
  welcomeMessage = "Welcome back",
  showWelcome = true,
  userDisplay,
  className,
}: DashboardHeaderProps) {
  const containerClasses = [
    "mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={containerClasses}>
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {leftSlot}

        <div className="flex min-w-0 flex-col justify-center">
          {breadcrumbs && breadcrumbs.length > 0 ? (
            <StaticBreadcrumbs items={breadcrumbs} />
          ) : (
            <Suspense fallback={<BreadcrumbFallback />}>
              <HeaderBreadcrumbs />
            </Suspense>
          )}

          {showWelcome && welcomeMessage ? (
            <p className="hidden truncate text-xs text-zinc-500 sm:block dark:text-zinc-400">
              {welcomeMessage}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <Button
          variant="ghost"
          size="sm"
          aria-disabled="true"
          aria-label="Notifications (coming soon)"
          title="Notifications are coming soon"
          className="h-9 w-9 cursor-not-allowed px-0 text-zinc-500 opacity-80 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-200"
        >
          <BellIcon />
        </Button>

        <span
          aria-hidden="true"
          className="hidden h-5 w-px bg-zinc-200 sm:block dark:bg-zinc-800"
        />

        <ProfileMenu userDisplay={userDisplay} />
      </div>
    </div>
  );
}
