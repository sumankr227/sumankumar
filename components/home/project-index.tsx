"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";
import { SectionLabel } from "@/components/ui/section-label";
import { QuestionText } from "@/components/ui/question-text";
import { Pending } from "@/components/ui/pending";

/**
 * (02) Selected work — the project index.
 *
 * Desktop (≥1024): rows in cols 1–8, sticky cover preview in cols 9–12.
 *   Active row = hovered/focused row; otherwise the row nearest the viewport centre,
 *   so the preview also works for keyboard and scroll-only users.
 * Tablet/mobile: each row becomes a card with its cover always visible.
 */
export function ProjectIndex({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const pointerInside = useRef(false);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const reduce = useReducedMotion();

  // Scroll-linked active row (desktop only, when the pointer is not over the list).
  const syncToScroll = useCallback(() => {
    if (pointerInside.current) return;
    if (!window.matchMedia("(min-width: 64rem)").matches) return;
    const centre = window.innerHeight / 2;
    let best = 0;
    let bestDist = Infinity;
    rowRefs.current.forEach((el, i) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - centre);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(syncToScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [syncToScroll]);

  const current = projects[active];

  return (
    <section id="work" aria-labelledby="work-label" className="container-site section-gap">
      {/* Header row */}
      <div className="grid-site items-end gap-y-4">
        <div className="col-span-3 sm:col-span-4 lg:col-span-3">
          <SectionLabel id="work-label" index="02" label="Selected work" />
        </div>
        <p className="text-micro col-span-1 justify-self-end text-graphite sm:col-span-4 lg:col-span-3 lg:col-start-10">
          {String(projects.length).padStart(2, "0")} projects
        </p>
      </div>

      <div
        aria-hidden="true"
        className="text-micro mt-10 hidden grid-cols-8 gap-x-(--gutter) border-b border-hairline pb-3 text-graphite lg:grid lg:w-[calc((100%-11*var(--gutter))/12*8+7*var(--gutter))]"
      >
        <span className="col-span-1">No.</span>
        <span className="col-span-5">Question — Project</span>
        <span className="col-span-2 justify-self-end">Year</span>
      </div>

      <div className="grid-site mt-8 lg:mt-0">
        {/* Rows */}
        <ol
          className="col-span-full lg:col-span-8"
          onPointerEnter={() => (pointerInside.current = true)}
          onPointerLeave={() => {
            pointerInside.current = false;
            syncToScroll();
          }}
        >
          {projects.map((p, i) => (
            <li
              key={p.slug}
              ref={(el) => {
                rowRefs.current[i] = el;
              }}
              className="border-hairline max-lg:mb-16 max-lg:last:mb-0 lg:border-b"
            >
              <Link
                href={`/work/${p.slug}`}
                data-active={active === i}
                className="index-row tap-feedback group block outline-offset-4 lg:grid lg:grid-cols-8 lg:gap-x-(--gutter) lg:py-8"
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-label={`${p.number}. ${p.name} — ${p.question}`}
              >
                {/* Mobile/tablet: number + year rule */}
                <div className="text-meta flex items-center gap-3 text-graphite lg:hidden">
                  <span className="text-ink">{p.number}</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-hairline" />
                  <span>{p.year ?? <Pending label="Year" />}</span>
                </div>

                {/* Mobile/tablet: always-visible cover */}
                <div className="mt-4 lg:hidden">
                  <Cover project={p} sizes="(min-width: 640px) 90vw, 100vw" />
                </div>

                {/* Desktop number */}
                <span className="index-number text-meta hidden pt-3 text-ink lg:col-span-1 lg:block">
                  {p.number}
                </span>

                <div className="mt-5 lg:col-span-7 lg:mt-0">
                  <p className="index-question text-question max-w-[28ch] lg:max-w-[30ch]">
                    <QuestionText text={p.question} />
                  </p>
                  {p.questionStatus === "shortened-awaiting-approval" && (
                    <Pending label="Shortened — approve" className="mt-2" />
                  )}
                  <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="text-h4">{p.name}</span>
                    <span className="text-meta text-graphite">{p.disciplines.join(" / ")}</span>
                    <span className="text-meta ml-auto hidden text-graphite lg:inline">
                      {p.year ?? <Pending label="Year" />}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ol>

        {/* Desktop sticky preview */}
        <aside
          aria-hidden="true"
          className="hidden lg:col-span-4 lg:col-start-9 lg:block"
        >
          <div className="sticky top-24 pt-8">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={current.slug}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.4, 0, 0.2, 1] }}
              >
                <Cover project={current} sizes="(min-width: 1440px) 432px, 30vw" />
                <p className="text-micro mt-3 flex justify-between text-graphite">
                  <span>Fig. {current.number}</span>
                  <span className="truncate pl-4">{current.name}</span>
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </section>
  );
}

/** Cover shown uncropped at its native ratio (covers have baked-in text near the edges). */
function Cover({ project, sizes }: { project: Project; sizes: string }) {
  if (!project.cover) {
    return (
      <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 border border-dashed border-graphite bg-raised p-6 text-center">
        <span className="text-micro text-graphite">Cover pending</span>
        <span className="text-caption max-w-[28ch] text-graphite">{project.coverPendingNote}</span>
      </div>
    );
  }
  const { src, width, height, alt } = project.cover;
  return (
    <div className="relative w-full overflow-hidden bg-raised" style={{ aspectRatio: `${width} / ${height}` }}>
      <Image src={src} alt={alt} fill sizes={sizes} quality={75} className="object-contain" />
    </div>
  );
}
