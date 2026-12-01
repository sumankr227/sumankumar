import Image from "next/image";
import { ViewTransition } from "react";
import type { Project } from "@/content/types";

/** Centred case-study header: title, one-liner, "Project • Year", joined tags, then the cover. */
export function CaseHero({ project }: { project: Project }) {
  return (
    <header className="container-site pt-28 sm:pt-36">
      <div className="mx-auto max-w-[62rem] text-center">
        <h1 className="text-title">{project.title}</h1>
        <p className="text-lead mx-auto mt-4 max-w-[46rem] text-graphite">{project.description}</p>
        <p className="text-small mt-6 text-graphite">
          <span className="font-semibold text-ink-strong">{project.name}</span> • {project.year}
        </p>
        <ul className="pill-group mt-4 justify-center" aria-label="Tags">
          {[project.category, ...project.tags].map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-12 max-w-[1000px] sm:mt-16">
        <ViewTransition name={`cover-${project.slug}`} share="cover-morph" default="none">
          <div
            className="relative overflow-hidden rounded-2xl bg-surface-strong shadow-[0_40px_70px_-40px_rgb(var(--shadow)/0.55)]"
            style={{ aspectRatio: `${project.cover.width} / ${project.cover.height}` }}
          >
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1100px) 1000px, 94vw"
              quality={85}
              className="object-cover"
            />
          </div>
        </ViewTransition>
        {project.notice && (
          <p className="text-small mx-auto mt-5 max-w-[44rem] text-center text-graphite" role="note">
            {project.notice}
          </p>
        )}
      </div>
    </header>
  );
}
