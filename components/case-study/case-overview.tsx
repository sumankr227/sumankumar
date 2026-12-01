"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/content/types";

/**
 * Overview: summary sentence, key-number chips, role/timeline/disciplines,
 * the problem + solution behind a "Read the story" toggle, then the four-step approach strip.
 */
export function CaseOverview({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const { problem, solution } = project.caseStudy.overview;
  const meta = [
    { label: project.role ? "Role" : "Context", value: project.role ?? project.context, sub: project.role ? project.context : project.disciplines },
    { label: "Timeline", value: project.timeline, sub: project.year },
    { label: "Disciplines", value: project.disciplines, sub: project.tools },
  ];

  return (
    <section aria-labelledby="overview-title" className="container-site pt-16 sm:pt-20" id="overview">
      <div className="mx-auto max-w-[48rem]">
        <h2 id="overview-title" className="text-label">
          Overview
        </h2>
        <p className="mt-3 font-display text-[19px] leading-snug font-medium text-ink-strong sm:text-[21px]">{solution}</p>

        <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {project.highlights.map((h) => (
            <li key={h.label} className="rounded-xl border border-hairline bg-surface px-3.5 py-3">
              <span className="block font-display text-[22px] leading-none font-semibold text-ink-strong">{h.value}</span>
              <span className="mt-1.5 block text-[12.5px] leading-snug text-graphite">{h.label}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-8 grid gap-6 sm:grid-cols-3">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="text-label">{m.label}</dt>
              <dd className="mt-1.5 text-[15px] font-normal text-ink-strong">{m.value}</dd>
              {m.sub && <dd className="text-small mt-0.5 text-graphite">{m.sub}</dd>}
            </div>
          ))}
        </dl>

        <div className="relative mt-8">
          <div className={`space-y-4 overflow-hidden transition-[max-height] duration-500 ${open ? "max-h-[60rem]" : "max-h-[5.2rem]"}`}>
            <p className="text-body text-graphite">
              <span className="font-medium text-ink-strong">The problem. </span>
              {problem}
            </p>
            <p className="text-body text-graphite">
              <span className="font-medium text-ink-strong">The question. </span>
              {project.question}
            </p>
          </div>
          {!open && <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-paper to-transparent" />}
        </div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="tap-feedback mt-4 inline-flex items-center gap-1.5 rounded-full border border-hairline-strong px-4 py-1.5 text-[14px] font-normal text-ink-strong transition-colors hover:border-ink"
        >
          {open ? "Show less" : "Read the story"}
          <ChevronDown aria-hidden="true" strokeWidth={1.8} className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      </div>

      <div
        className="mx-auto mt-16 max-w-[76rem] rounded-[28px] border p-6 sm:mt-20 sm:p-10"
        style={{
          borderColor: `color-mix(in srgb, ${project.accent} 35%, transparent)`,
          backgroundImage: `linear-gradient(to bottom, color-mix(in srgb, ${project.accent} 7%, transparent), transparent)`,
        }}
      >
        <h2 className="font-display text-[24px] font-semibold sm:text-[28px]" style={{ color: project.accent }}>
          My approach
        </h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {project.approach.map((step, i) => (
            <li key={step.title}>
              <div className="flex items-center gap-3">
                <span
                  className="grid size-7 shrink-0 place-items-center rounded-full border text-[12px] font-semibold"
                  style={{ borderColor: project.accent, color: project.accent }}
                >
                  {i + 1}
                </span>
                <span className="font-display text-[17px] font-semibold text-ink-strong">{step.title}</span>
                {i < project.approach.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-hairline-strong lg:block" />}
              </div>
              <p className="text-small mt-2.5 text-graphite">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
