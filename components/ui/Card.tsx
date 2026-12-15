import type { HTMLAttributes } from "react";

/**
 * Outer container box for grouping related content (feature blocks, stats, forms).
 */
export function Card({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const classes = [
    "rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-950",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={classes} {...props} />;
}

/**
 * Top section of a Card, usually holding CardTitle and CardDescription.
 */
export function CardHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const classes = ["flex flex-col gap-1.5", className]
    .filter(Boolean)
    .join(" ");

  return <div className={classes} {...props} />;
}

/**
 * Heading displayed inside a CardHeader.
 */
export function CardTitle({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  const classes = [
    "text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <h3 className={classes} {...props} />;
}

/**
 * Supporting subtitle or summary text inside a CardHeader.
 */
export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  const classes = ["text-sm leading-6 text-zinc-600 dark:text-zinc-400", className]
    .filter(Boolean)
    .join(" ");

  return <p className={classes} {...props} />;
}

/**
 * Main body area below CardHeader.
 */
export function CardContent({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const classes = ["mt-4", className].filter(Boolean).join(" ");

  return <div className={classes} {...props} />;
}
