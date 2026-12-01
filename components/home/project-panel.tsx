import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/content/types";
import { Reveal } from "@/components/motion/reveal";

/**
 * Large project panel (Sam Mei–inspired): a soft surface holding the cover at its native ratio,
 * with title, description and metadata beneath. The whole panel is one link.
 * The cover shares a view-transition name with the case-study hero, so it morphs between pages.
 */
export function ProjectPanel({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { cover } = project;
  return (
    <Reveal as="li">
      <Link
        href={`/work/${project.slug}`}
        className="project-panel tap-feedback group block rounded-(--radius-panel) bg-surface p-3 sm:p-5 lg:p-7"
      >
        <ViewTransition name={`cover-${project.slug}`} share="cover-morph" default="none">
          <div
            className="project-media relative overflow-hidden rounded-(--radius-media) bg-surface-strong"
            style={{ aspectRatio: `${cover.width} / ${cover.height}` }}
          >
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              sizes="(min-width: 1440px) 1240px, (min-width: 1024px) 88vw, 96vw"
              quality={85}
              className="object-cover"
              {...(priority ? { preload: true } : {})}
            />
          </div>
        </ViewTransition>

        <div className="grid gap-x-8 gap-y-5 px-1 pt-6 pb-2 sm:px-2 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:px-3">
          <div className="max-w-[40rem]">
            <p className="text-meta text-graphite">
              {project.number} · {project.name}
            </p>
            <h3 className="text-card-title mt-2">{project.title}</h3>
            <p className="text-body mt-3 text-graphite">{project.description}</p>
          </div>

          <div className="flex flex-col gap-4 lg:items-end lg:text-right">
            <p className="text-meta text-graphite">
              {project.category} · {project.year}
            </p>
            <ul className="flex flex-wrap gap-1.5 lg:justify-end" aria-label="Tags">
              <li className="pill border-ink/25 text-ink">Case study</li>
              {project.tags.map((t) => (
                <li key={t} className="pill">
                  {t}
                </li>
              ))}
            </ul>
            <span className="project-cta mt-auto inline-flex items-center gap-2 text-[15px] font-medium text-graphite">
              View case study <ArrowRight aria-hidden="true" strokeWidth={1.6} className="size-4" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
