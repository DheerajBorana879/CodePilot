"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/Button";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Mobile navigation trigger and accessible modal drawer for the workspace Sidebar.
 * Renders the drawer via a portal into `document.body` so sticky/blur header stacking contexts
 * never clip the full-viewport overlay.
 */
export function MobileSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const drawerId = useId();
  const triggerWrapperRef = useRef<HTMLDivElement>(null);
  const closeWrapperRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const restoreFocusOnCloseRef = useRef(true);

  const openDrawer = useCallback(() => {
    restoreFocusOnCloseRef.current = true;
    setIsOpen(true);
  }, []);

  const closeDrawer = useCallback((restoreFocus = true) => {
    restoreFocusOnCloseRef.current = restoreFocus;
    setIsOpen(false);
  }, []);

  // Close automatically when crossing into the desktop `lg` breakpoint (1024px).
  useEffect(() => {
    if (!isOpen) return;

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeDrawer(false);
      }
    };

    mediaQuery.addEventListener("change", handleBreakpointChange);
    return () => {
      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [isOpen, closeDrawer]);

  // Close on browser history navigation (back/forward) while drawer is open.
  useEffect(() => {
    if (!isOpen) return;

    const handlePopState = () => {
      closeDrawer(false);
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [isOpen, closeDrawer]);

  // Manage body scroll lock, Escape closing, Tab focus trapping, and focus restoration.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const triggerWrapper = triggerWrapperRef.current;
    document.body.style.overflow = "hidden";

    const closeButton = closeWrapperRef.current?.querySelector("button");
    if (closeButton) {
      closeButton.focus();
    } else {
      drawerRef.current?.focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer(true);
        return;
      }

      if (event.key !== "Tab") return;

      const drawerEl = drawerRef.current;
      if (!drawerEl) return;

      const focusables = Array.from(
        drawerEl.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => !el.hasAttribute("aria-hidden"));

      if (focusables.length === 0) {
        event.preventDefault();
        drawerEl.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey) {
        if (
          activeElement === first ||
          !drawerEl.contains(activeElement)
        ) {
          event.preventDefault();
          last.focus();
        }
      } else if (
        activeElement === last ||
        !drawerEl.contains(activeElement)
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);

      if (restoreFocusOnCloseRef.current) {
        triggerWrapper?.querySelector("button")?.focus();
      }
    };
  }, [isOpen, closeDrawer]);

  return (
    <>
      <div ref={triggerWrapperRef} className="flex items-center lg:hidden">
        <Button
          variant="ghost"
          size="sm"
          aria-expanded={isOpen}
          aria-controls={drawerId}
          aria-label="Open navigation menu"
          onClick={openDrawer}
          className="h-9 w-9 px-0"
        >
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
        </Button>
      </div>

      {isOpen
        ? createPortal(
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                aria-hidden="true"
                onClick={() => closeDrawer(true)}
                className="fixed inset-0 bg-zinc-950/50 backdrop-blur-xs"
              />

              <div
                ref={drawerRef}
                id={drawerId}
                role="dialog"
                aria-modal="true"
                aria-label="Workspace navigation"
                tabIndex={-1}
                className="fixed inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-zinc-200 bg-white shadow-xl outline-none dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div
                  ref={closeWrapperRef}
                  className="flex h-16 items-center justify-end border-b border-zinc-200 px-4 dark:border-zinc-800"
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label="Close navigation menu"
                    onClick={() => closeDrawer(true)}
                    className="h-9 w-9 px-0"
                  >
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
                  </Button>
                </div>

                <div className="flex-1 overflow-y-auto">
                  <Sidebar onNavigate={() => closeDrawer(false)} />
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
