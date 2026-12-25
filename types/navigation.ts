/**
 * Shared shape for navigation links used in the header and footer.
 */
export interface NavItem {
  /** Visible link label shown to the user. */
  label: string;
  /** Route path inside the Next.js app (for example, "/dashboard"). */
  href: string;
  /** Optional short status tag (for example, "Soon" or "Beta"). */
  badge?: string;
}

/**
 * Supported icon identifiers for workspace sidebar items.
 */
export type SidebarIconName =
  | "dashboard"
  | "dsa"
  | "analytics"
  | "interviews"
  | "resume"
  | "settings";

/**
 * Navigation item shape for the workspace sidebar.
 * Implemented items define `href`; upcoming items omit `href` and set `disabled: true`.
 */
export interface SidebarNavItem {
  label: string;
  href?: string;
  badge?: string;
  icon: SidebarIconName;
  disabled?: boolean;
}

/**
 * Single crumb entry rendered in the dashboard header breadcrumb trail.
 */
export interface BreadcrumbItem {
  /** Visible breadcrumb label (for example, "Workspace" or "Dashboard"). */
  label: string;
  /** Optional route destination. Omit for the active or non-navigable crumb. */
  href?: string;
}

/**
 * Display-only placeholder user metadata shown in the header profile menu.
 * Replace with authenticated session data once authentication is implemented.
 */
export interface HeaderUserDisplay {
  /** Display label shown in the profile menu header (for example, "Guest"). */
  name: string;
  /** Secondary status line (for example, "Authentication coming soon"). */
  subtitle?: string;
  /** Optional short initials (1–2 chars) rendered instead of the default user icon. */
  initials?: string;
}
