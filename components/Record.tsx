import type { ReactNode } from "react";

/**
 * The page's one structural device: a right-aligned gutter carrying a date or
 * a field name, and the content beside it. On small screens the gutter moves
 * above the content and aligns left.
 */
export function Record({
  gutter,
  children,
  className = "",
}: {
  gutter?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`grid gap-x-10 gap-y-1.5 md:grid-cols-[8.5rem_1fr] ${className}`}
    >
      <div className="font-display text-[0.8125rem] leading-6 tabular-nums text-ink-soft md:pt-[0.3rem] md:text-right">
        {gutter}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
