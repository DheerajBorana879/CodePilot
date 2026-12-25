"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { SidebarIconName, SidebarNavItem } from "@/types/navigation";

const SIDEBAR_ITEMS: SidebarNavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "dashboard",
  },
  {
    label: "DSA Tracker",
    icon: "dsa",
    badge: "Coming Soon",
    disabled: true,
  },
  {
    label: "Analytics",
    icon: "analytics",
    badge: "Coming Soon",
    disabled: true,
  },
  {
    label: "AI Mock Interviews",
    icon: "interviews",
    badge: "Coming Soon",
    disabled: true,
  },
  {
    label: "AI Resume Reviewer",
    icon: "resume",
    badge: "Coming Soon",
    disabled: true,
  },
  {
    label: "Settings",
    icon: "settings",
    badge: "Coming Soon",
    disabled: true,
  },
];

function SidebarIcon({ name }: { name: SidebarIconName }) {
  const commonProps = {
    "aria-hidden": true as const,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.75",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-4 w-4 shrink-0",
  };

  switch (name) {
    case "dashboard":
      return (
        <svg {...commonProps}>
          <rect x="3" y="3" width="7" height="9" rx="1.5" />
          <rect x="14" y="3" width="7" height="5" rx="1.5" />
          <rect x="14" y="12" width="7" height="9" rx="1.5" />
          <rect x="3" y="16" width="7" height="5" rx="1.5" />
        </svg>
      );
    case "dsa":
      return (
        <svg {...commonProps}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case "analytics":
      return (
        <svg {...commonProps}>
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-3 3" />
        </svg>
      );
    case "interviews":
      return (
        <svg {...commonProps}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "resume":
      return (
        <svg {...commonProps}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M8 13h8" />
          <path d="M8 17h5" />
        </svg>
      );
    case "settings":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.84 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
  }
}

export interface SidebarProps {
  /** Optional callback fired when an active navigation link is clicked (used to close mobile drawer). */
  onNavigate?: () => void;
  /** Optional extra Tailwind classes for the sidebar root element. */
  className?: string;
}

/**
 * Reusable workspace sidebar navigation shared by the desktop shell and mobile drawer.
 * Uses `usePathname` to highlight the active route while keeping unimplemented items non-interactive.
 */
export function Sidebar({ onNavigate, className }: SidebarProps) {
  const pathname = usePathname();

  const rootClasses = [
    "flex h-full flex-col justify-between bg-white px-4 py-5 dark:bg-zinc-950",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClasses}>
      <div className="flex flex-col gap-6">
        <div className="flex items-center px-2">
          <Link
            href="/"
            onClick={onNavigate}
            className="inline-flex items-center gap-2.5 rounded-md text-base font-semibold tracking-tight text-zinc-900 transition-colors hover:text-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:text-zinc-50 dark:hover:text-zinc-300 dark:focus-visible:ring-zinc-100"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-xs font-bold text-white dark:bg-zinc-50 dark:text-zinc-900"
            >
              CP
            </span>
            <span>CodePilot</span>
          </Link>
        </div>

        <nav aria-label="Workspace navigation">
          <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Workspace
          </p>

          <ul className="flex flex-col gap-1">
            {SIDEBAR_ITEMS.map((item) => {
              if (!item.href || item.disabled) {
                return (
                  <li key={item.label}>
                    <div
                      aria-disabled="true"
                      className="flex select-none items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 dark:text-zinc-500"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <SidebarIcon name={item.icon} />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge ? (
                        <span className="shrink-0 rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
                          {item.badge}
                        </span>
                      ) : null}
                    </div>
                  </li>
                );
              }

              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={isActive ? "page" : undefined}
                    className={[
                      "flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:focus-visible:ring-zinc-100",
                      isActive
                        ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                        : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50",
                    ].join(" ")}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <SidebarIcon name={item.icon} />
                      <span className="truncate">{item.label}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="border-t border-zinc-200 pt-4 dark:border-zinc-800">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 shrink-0"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
