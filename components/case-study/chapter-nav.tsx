"use client";

import { useEffect, useState } from "react";

type Item = { id: string; title: string };

/**
 * Sticky contents list for desktop. Highlights the chapter currently in view.
 * Mobile uses the collapsible <ChapterMenu> instead.
 */
export function ChapterNav({ items, accent }: { items: Item[]; accent: string }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="Chapters" className="sticky top-[calc(var(--header-h)+32px)]">
      <p className="text-micro text-graphite">Contents</p>
      <ol className="mt-4 space-y-1 border-l border-hairline">
        {items.map((item, i) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className="-ml-px flex gap-3 border-l py-1.5 pl-4 text-[13.5px] leading-snug transition-colors duration-150 hover:text-ink"
                style={{
                  borderColor: isActive ? accent : "transparent",
                  color: isActive ? "var(--color-ink)" : "var(--color-graphite)",
                }}
              >
                <span className="font-mono text-[11px] tabular-nums opacity-70">{String(i + 1).padStart(2, "0")}</span>
                {item.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Mobile/tablet contents — a native disclosure, no JavaScript required. */
export function ChapterMenu({ items }: { items: Item[] }) {
  return (
    <details className="group rounded-(--radius-media) border border-hairline px-5 py-4 lg:hidden">
      <summary className="text-micro flex cursor-pointer list-none items-center justify-between text-graphite">
        Contents · {items.length} chapters
        <span aria-hidden="true" className="text-base transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <ol className="mt-4 space-y-2">
        {items.map((item, i) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="text-body-s flex gap-3">
              <span className="font-mono text-[11px] tabular-nums text-graphite">{String(i + 1).padStart(2, "0")}</span>
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
