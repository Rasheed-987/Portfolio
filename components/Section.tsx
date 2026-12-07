import type { ReactNode } from "react";

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`}>
      <div className="flex items-baseline gap-6">
        <h2
          id={`${id}-heading`}
          className="font-display text-[1.375rem] font-semibold tracking-[-0.02em]"
        >
          {title}
        </h2>
        <span className="h-px flex-1 bg-rule" aria-hidden="true" />
      </div>
      <div className="mt-9">{children}</div>
    </section>
  );
}
