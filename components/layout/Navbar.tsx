"use client";

import Link from "next/link";
import { useEffect, useId, useState, type MouseEvent } from "react";
import { Button } from "@/components/ui/Button";
import type { NavItem } from "@/types/navigation";

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  // Temporary placeholder until the Features section or route is implemented.
  { label: "Features", href: "#features-placeholder", badge: "Soon" },
];

interface PlaceholderAction {
  label: string;
  variant: "ghost" | "outline" | "primary";
  title: string;
}

const PLACEHOLDER_ACTIONS: PlaceholderAction[] = [
  {
    label: "Login",
    variant: "ghost",
    title: "Login is a temporary placeholder until authentication is implemented",
  },
  {
    label: "Get Started",
    variant: "primary",
    title: "Get Started is a temporary placeholder until onboarding is implemented",
  },
];

function PlaceholderBadge({ inverted = false }: { inverted?: boolean }) {
  return (
    <span
      className={
        inverted
          ? "rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium text-white dark:bg-zinc-900/15 dark:text-zinc-900"
          : "rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
      }
    >
      Soon
    </span>
  );
}

interface NavLinksProps {
  items: NavItem[];
  mobile?: boolean;
  onNavigate: () => void;
}

function NavLinks({ items, mobile = false, onNavigate }: NavLinksProps) {
  const handleClick = (
    event: MouseEvent<HTMLAnchorElement>,
    isPlaceholder: boolean,
  ) => {
    if (isPlaceholder) {
      // Prevent hash updates or broken navigation while destination is a placeholder.
      event.preventDefault();
      return;
    }
    onNavigate();
  };

  return (
    <ul className={mobile ? "flex flex-col gap-1" : "flex items-center gap-6"}>
      {items.map((item) => {
        const isPlaceholder = item.href.startsWith("#");

        const baseClasses = mobile
          ? "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:focus-visible:ring-zinc-100"
          : "inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:focus-visible:ring-zinc-100";

        const stateClasses = isPlaceholder
          ? mobile
            ? "cursor-not-allowed text-zinc-500 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-900"
            : "cursor-not-allowed text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
          : mobile
            ? "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
            : "text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-50";

        return (
          <li key={item.label}>
            <Link
              href={item.href}
              onClick={(event) => handleClick(event, isPlaceholder)}
              aria-disabled={isPlaceholder || undefined}
              title={
                isPlaceholder
                  ? `${item.label} is a temporary placeholder`
                  : undefined
              }
              className={`${baseClasses} ${stateClasses}`}
            >
              <span>{item.label}</span>
              {item.badge ? (
                <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ActionButtons({ mobile = false }: { mobile?: boolean }) {
  return (
    <div
      className={
        mobile
          ? "mt-4 flex flex-col gap-2 border-t border-zinc-200 pt-4 dark:border-zinc-800"
          : "hidden items-center gap-3 md:flex"
      }
    >
      {PLACEHOLDER_ACTIONS.map((action) => {
        const isPrimary = action.variant === "primary";
        const resolvedVariant =
          mobile && action.variant === "ghost" ? "outline" : action.variant;

        return (
          <Button
            key={action.label}
            variant={resolvedVariant}
            size="sm"
            aria-disabled="true"
            title={action.title}
            className={`${mobile ? "w-full " : ""}cursor-not-allowed opacity-85`}
          >
            <span>{action.label}</span>
            <PlaceholderBadge inverted={isPrimary} />
          </Button>
        );
      })}
    </div>
  );
}

/**
 * Responsive and accessible top navigation bar for CodePilot.
 * Uses `NavItem` for navigation links and reuses `Button` for actions and mobile menu controls.
 */
export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuId = useId();

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={closeMobileMenu}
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

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          <NavLinks items={NAV_ITEMS} onNavigate={closeMobileMenu} />
        </nav>

        <ActionButtons />

        <div className="flex items-center md:hidden">
          <Button
            variant="ghost"
            size="sm"
            aria-expanded={isMobileMenuOpen}
            aria-controls={mobileMenuId}
            aria-label={
              isMobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="px-2"
          >
            {isMobileMenuOpen ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </svg>
            )}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <div
          id={mobileMenuId}
          className="border-t border-zinc-200 bg-white px-4 pb-5 pt-3 dark:border-zinc-800 dark:bg-zinc-950 md:hidden"
        >
          <nav aria-label="Mobile navigation">
            <NavLinks items={NAV_ITEMS} mobile onNavigate={closeMobileMenu} />
            <ActionButtons mobile />
          </nav>
        </div>
      ) : null}
    </header>
  );
}
