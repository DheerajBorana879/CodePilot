"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { BreadcrumbItem } from "@/types/navigation";

const SEGMENT_LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  "dsa-tracker": "DSA Tracker",
  analytics: "Analytics",
  interviews: "AI Mock Interviews",
  resume: "AI Resume Reviewer",
  settings: "Settings",
};

function formatSegment(segment: string): string {
  let decoded = segment;
  try {
    decoded = decodeURIComponent(segment);
  } catch {
    decoded = segment;
  }

  const mapped = SEGMENT_LABELS[decoded.toLowerCase()];
  if (mapped) return mapped;

  return decoded
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function buildBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return [{ label: "Workspace" }];
  }

  const isDashboardRoot = segments.length === 1 && segments[0] === "dashboard";
  const crumbs: BreadcrumbItem[] = [
    isDashboardRoot
      ? { label: "Workspace" }
      : { label: "Workspace", href: "/dashboard" },
  ];

  segments.forEach((segment, index) => {
    const isLast = index === segments.length - 1;
    const href = `/${segments.slice(0, index + 1).join("/")}`;
    crumbs.push({
      label: formatSegment(segment),
      href: isLast ? undefined : href,
    });
  });

  return crumbs;
}

/**
 * Client Component that derives workspace breadcrumbs (`Workspace / Dashboard`)
 * from the active pathname so `DashboardHeader` can remain a Server Component.
 */
export function HeaderBreadcrumbs() {
  const pathname = usePathname();
  const items = buildBreadcrumbs(pathname);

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
