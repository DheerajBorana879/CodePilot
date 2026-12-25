"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { Button } from "@/components/ui/Button";
import type { HeaderUserDisplay } from "@/types/navigation";

const DEFAULT_USER_DISPLAY: HeaderUserDisplay = {
  name: "Guest",
  subtitle: "Authentication coming soon",
};

type ProfileMenuItem =
  | {
      id: string;
      label: string;
      href: string;
      disabled?: false;
      badge?: never;
    }
  | {
      id: string;
      label: string;
      href?: undefined;
      disabled: true;
      badge?: string;
    };

const PROFILE_MENU_ITEMS: ProfileMenuItem[] = [
  {
    id: "home",
    label: "Back to Home",
    href: "/",
  },
  {
    id: "profile",
    label: "Profile",
    disabled: true,
    badge: "Soon",
  },
  {
    id: "settings",
    label: "Settings",
    disabled: true,
    badge: "Soon",
  },
  {
    id: "sign-in",
    label: "Sign in",
    disabled: true,
    badge: "Soon",
  },
];

function UserAvatarIcon() {
  return (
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
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function ChevronDownIcon({ rotated }: { rotated: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={[
        "hidden h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform duration-150 sm:block dark:text-zinc-400",
        rotated ? "rotate-180" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export interface ProfileMenuProps {
  /** Display-only user metadata shown inside the trigger and menu header. */
  userDisplay?: HeaderUserDisplay;
}

/**
 * Accessible avatar trigger and profile dropdown menu implementing the WAI-ARIA
 * Menu Button pattern. Keeps authentication entries honestly disabled until auth exists.
 */
export function ProfileMenu({
  userDisplay = DEFAULT_USER_DISPLAY,
}: ProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerWrapperRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const pendingFocusRef = useRef<"first" | "last" | "container" | null>(null);
  const restoreFocusOnCloseRef = useRef(false);
  const wasOpenRef = useRef(false);

  const itemCount = PROFILE_MENU_ITEMS.length;

  const focusItemAt = useCallback(
    (index: number) => {
      if (itemCount === 0) return;
      const wrapped = ((index % itemCount) + itemCount) % itemCount;
      setActiveIndex(wrapped);
      itemRefs.current[wrapped]?.focus();
    },
    [itemCount],
  );

  const openMenu = useCallback((initialFocus: "first" | "last" | "container") => {
    pendingFocusRef.current = initialFocus;
    restoreFocusOnCloseRef.current = false;
    setIsOpen(true);
  }, []);

  const closeMenu = useCallback((restoreFocus = false) => {
    restoreFocusOnCloseRef.current = restoreFocus;
    pendingFocusRef.current = null;
    setActiveIndex(-1);
    setIsOpen(false);
  }, []);

  // Move focus when opening and restore trigger focus when closing.
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const target = pendingFocusRef.current;
      pendingFocusRef.current = null;

      if (target === "first") {
        focusItemAt(0);
      } else if (target === "last") {
        focusItemAt(itemCount - 1);
      } else if (target === "container") {
        menuRef.current?.focus();
      }
      return;
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      if (restoreFocusOnCloseRef.current) {
        restoreFocusOnCloseRef.current = false;
        triggerWrapperRef.current?.querySelector("button")?.focus();
      }
    }
  }, [isOpen, focusItemAt, itemCount]);

  // Dismiss on outside pointer click, Escape, Tab, or browser history navigation.
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        closeMenu(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key === "Tab") {
        closeMenu(false);
      }
    };

    const handlePopState = () => {
      closeMenu(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [isOpen, closeMenu]);

  const handleTriggerClick = () => {
    if (isOpen) {
      closeMenu(false);
    } else {
      openMenu("container");
    }
  };

  const handleTriggerKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (isOpen) {
        focusItemAt(0);
      } else {
        openMenu("first");
      }
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (isOpen) {
        focusItemAt(itemCount - 1);
      } else {
        openMenu("last");
      }
      return;
    }

    if ((event.key === "Enter" || event.key === " ") && !isOpen) {
      event.preventDefault();
      openMenu("first");
    }
  };

  const handleMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusItemAt(activeIndex === -1 ? 0 : activeIndex + 1);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      focusItemAt(activeIndex === -1 ? itemCount - 1 : activeIndex - 1);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      focusItemAt(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      focusItemAt(itemCount - 1);
    }
  };

  const handleLinkKeyDown = (event: ReactKeyboardEvent<HTMLAnchorElement>) => {
    if (event.key === " ") {
      event.preventDefault();
      event.currentTarget.click();
    }
  };

  const handleDisabledClick = (event: ReactMouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const handleDisabledKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
    }
  };

  const avatarInitials = userDisplay.initials?.trim().slice(0, 2).toUpperCase();

  return (
    <div ref={containerRef} className="relative flex items-center">
      <div ref={triggerWrapperRef}>
        <Button
          variant="ghost"
          size="sm"
          aria-haspopup="menu"
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-label={`Open profile menu (${userDisplay.name})`}
          onClick={handleTriggerClick}
          onKeyDown={handleTriggerKeyDown}
          className="h-9 gap-2 rounded-full px-1 sm:pr-2.5"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
          >
            {avatarInitials || <UserAvatarIcon />}
          </span>
          <span className="hidden max-w-24 truncate text-sm font-medium text-zinc-700 sm:inline dark:text-zinc-200">
            {userDisplay.name}
          </span>
          <ChevronDownIcon rotated={isOpen} />
        </Button>
      </div>

      {isOpen ? (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label="Profile options"
          tabIndex={-1}
          onKeyDown={handleMenuKeyDown}
          className="absolute right-0 top-full z-40 mt-2 w-60 max-w-[calc(100vw-2rem)] origin-top-right rounded-xl border border-zinc-200 bg-white p-1.5 shadow-lg outline-none dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="px-2.5 py-2">
            <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              {userDisplay.name}
            </p>
            {userDisplay.subtitle ? (
              <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                {userDisplay.subtitle}
              </p>
            ) : null}
          </div>

          <div
            role="separator"
            className="my-1 border-t border-zinc-200 dark:border-zinc-800"
          />

          <div className="flex flex-col gap-0.5">
            {PROFILE_MENU_ITEMS.map((item, index) => {
              const tabIndex = activeIndex === index ? 0 : -1;

              if (item.disabled) {
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    type="button"
                    role="menuitem"
                    aria-disabled="true"
                    tabIndex={tabIndex}
                    title={`${item.label} is coming soon`}
                    onClick={handleDisabledClick}
                    onKeyDown={handleDisabledKeyDown}
                    onFocus={() => setActiveIndex(index)}
                    className="flex w-full cursor-not-allowed items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-medium text-zinc-400 transition-colors focus-visible:bg-zinc-100 focus-visible:outline-none dark:text-zinc-500 dark:focus-visible:bg-zinc-900"
                  >
                    <span className="truncate">{item.label}</span>
                    {item.badge ? (
                      <span className="shrink-0 rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
                        {item.badge}
                      </span>
                    ) : null}
                  </button>
                );
              }

              return (
                <Link
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  href={item.href}
                  role="menuitem"
                  tabIndex={tabIndex}
                  onClick={() => closeMenu(false)}
                  onKeyDown={handleLinkKeyDown}
                  onFocus={() => setActiveIndex(index)}
                  className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:bg-zinc-100 focus-visible:text-zinc-950 focus-visible:outline-none dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50 dark:focus-visible:bg-zinc-900 dark:focus-visible:text-zinc-50"
                >
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
