/**
 * Shared shape for navigation links used in the header and dashboard sidebar.
 */
export interface NavItem {
  /** Visible link label shown to the user. */
  label: string;
  /** Route path inside the Next.js app (for example, "/dashboard"). */
  href: string;
  /** Optional short status tag (for example, "Soon" or "Beta"). */
  badge?: string;
}
