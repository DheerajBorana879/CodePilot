import Link from "next/link";
import { cacheLife } from "next/cache";
import type { NavItem } from "@/types/navigation";

const FOOTER_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
];

const UPCOMING_MODULES = [
  "DSA Progress Tracker",
  "AI Mock Interviews",
  "AI Resume Reviewer",
  "Performance Analytics",
] as const;

/**
 * Reusable site footer implemented as a cached Server Component.
 * Uses a daily cache lifetime so the copyright year refreshes regularly
 * while staying compatible with Next.js Cache Components prerendering.
 */
export async function Footer() {
  "use cache";
  cacheLife("days");

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-md text-lg font-semibold tracking-tight text-zinc-900 transition-colors hover:text-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:text-zinc-50 dark:hover:text-zinc-300 dark:focus-visible:ring-zinc-100"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-xs font-bold text-white dark:bg-zinc-50 dark:text-zinc-900"
              >
                CP
              </span>
              <span>CodePilot</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              An AI-powered placement preparation platform designed to help you
              practice DSA consistently, prepare for technical interviews, and
              build job-ready confidence.
            </p>
          </div>

          {/* Working navigation links */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Navigation
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex rounded-md text-sm text-zinc-600 transition-colors hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:text-zinc-400 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Non-clickable upcoming modules */}
          <div className="lg:col-span-4">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Upcoming Modules
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {UPCOMING_MODULES.map((moduleName) => (
                <li
                  key={moduleName}
                  className="flex items-center justify-between gap-3 text-sm text-zinc-500 dark:text-zinc-400"
                >
                  <span>{moduleName}</span>
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    Soon
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="mt-10 flex flex-col gap-2 border-t border-zinc-200 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:text-zinc-400">
          <p>&copy; {currentYear} CodePilot. All rights reserved.</p>
          <p>Structured preparation for software engineering placements.</p>
        </div>
      </div>
    </footer>
  );
}
