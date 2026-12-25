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
