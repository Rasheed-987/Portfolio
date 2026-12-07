import type { ReactNode } from "react";

/**
 * A page section: serif heading, one-line description, then content.
 * Every section after the first sits under a hairline rule.
 */
export function Section({
  id,
  title,
  description,
  ruled = true,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  ruled?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`mt-16 md:mt-20 ${ruled ? "border-t pt-6" : ""}`}
    >
      <h2
        id={`${id}-heading`}
        className="serif text-[1.875rem] leading-[2.25rem] text-ink md:text-[2.25rem] md:leading-[2.5rem]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-2 max-w-[42rem] text-base leading-6 text-ink-soft">
          {description}
        </p>
      ) : null}
      <div className="mt-8 md:mt-10">{children}</div>
    </section>
  );
}
