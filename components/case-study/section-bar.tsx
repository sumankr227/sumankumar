"use client";

import { useEffect, useRef, useState } from "react";

type Item = { id: string; label: string };

/**
 * Floating section bar pinned to the bottom of the viewport. Appears once the reader
 * scrolls past the hero, highlights the section in view, and keeps the active pill visible.
 */
export function SectionBar({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const [visible, setVisible] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [items]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  return (
    <nav
      aria-label="Case study sections"
      className={`fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 transition-all duration-300 sm:bottom-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <ul
        ref={listRef}
        className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-hairline-strong bg-paper/90 p-1.5 shadow-[0_14px_40px_-16px_rgb(var(--shadow)/0.45)] backdrop-blur-md"
      >
        {items.map((item) => {
          const on = item.id === active;
          return (
            <li key={item.id} data-id={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={on ? "true" : undefined}
                className={`block rounded-full px-3.5 py-1.5 text-[13.5px] whitespace-nowrap transition-colors sm:text-[14px] ${
                  on ? "bg-ink-strong font-normal text-paper" : "text-graphite hover:text-ink-strong"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
