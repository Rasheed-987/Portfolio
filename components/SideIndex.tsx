"use client";

import { useEffect, useState } from "react";
import { sections } from "@/lib/data";

export function SideIndex() {
  const [active, setActive] = useState<string>(sections[0].id);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.scrollY + window.innerHeight * 0.33;
      let current: string = sections[0].id;

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.offsetTop <= line) current = section.id;
      }

      // Once the page is scrolled to the end, the last section is the one
      // being read, whatever the measuring line says.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) current = sections[sections.length - 1].id;

      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Page sections"
      className="fixed left-9 top-1/2 hidden -translate-y-1/2 xl:block"
    >
      <ul className="space-y-3.5">
        {sections.map((s) => {
          const isActive = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={isActive ? "true" : undefined}
                className="group flex items-center gap-3 font-display text-[0.8125rem]"
              >
                <span
                  aria-hidden="true"
                  className={`h-px transition-all duration-300 ${
                    isActive
                      ? "w-8 bg-accent"
                      : "w-3 bg-rule group-hover:w-6 group-hover:bg-ink-soft"
                  }`}
                />
                <span
                  className={`transition-colors ${
                    isActive
                      ? "text-accent"
                      : "text-ink-soft group-hover:text-ink"
                  }`}
                >
                  {s.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
