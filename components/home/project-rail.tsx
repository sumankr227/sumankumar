"use client";

import { useEffect, useState } from "react";
import { projects } from "@/content/projects";

/**
 * Small project navigator on the left edge (desktop): one dash per project;
 * the project in view gets a longer, darker dash. Each dash jumps to its card.
 */
export function ProjectRail() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = projects.map((p) => document.getElementById(`work-${p.slug}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (vis[0]) setActive(vis[0].target.id.replace("work-", ""));
      },
      { threshold: [0.25, 0.5, 0.75] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="Jump to project" className="fixed top-1/2 left-3 z-40 hidden -translate-y-1/2 min-[1600px]:block">
      <ul className="flex flex-col">
        {projects.map((p) => {
          const on = active === p.slug;
          return (
            <li key={p.slug}>
              <a href={`#work-${p.slug}`} aria-label={p.title} aria-current={on ? "true" : undefined} className="group flex h-4 w-8 items-center">
                <span
                  className={`block h-px transition-all duration-300 ${on ? "w-6 bg-ink-strong" : "w-3.5 bg-graphite/60 group-hover:w-5 group-hover:bg-ink"}`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
