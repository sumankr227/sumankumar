import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/content/types";
import { Reveal } from "@/components/motion/reveal";

/**
 * Homepage project card: a large rounded sheet, the cover centred with a soft shadow,
 * title + one-liner on the left and "Project • Year" with joined tags on the right.
 * Hover lifts the cover and reveals a "Read the case study" chip.
 */
export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { cover } = project;
  return (
    <Reveal as="li">
      <Link
        id={`work-${project.slug}`}
        href={`/work/${project.slug}`}
        className="project-card sheet tap-feedback block scroll-mt-24 px-4 pt-8 pb-9 sm:px-10 sm:pt-14 sm:pb-12 lg:px-20 lg:pt-16 lg:pb-14"
      >
        <div className="relative mx-auto max-w-[960px]">
          <ViewTransition name={`cover-${project.slug}`} share="cover-morph" default="none">
            <div
              className="project-media relative overflow-hidden rounded-2xl bg-surface-strong"
              style={{ aspectRatio: `${cover.width} / ${cover.height}` }}
            >
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                sizes="(min-width: 1440px) 960px, (min-width: 1024px) 72vw, 92vw"
                quality={85}
                className="object-cover"
                {...(priority ? { preload: true } : {})}
              />
            </div>
          </ViewTransition>
          <span
            aria-hidden="true"
            className="project-chip pointer-events-none absolute inset-x-0 bottom-[12%] mx-auto hidden w-fit items-center gap-2 rounded-full border border-hairline bg-paper px-4 py-2 text-[14px] font-normal text-ink-strong shadow-[0_10px_28px_-12px_rgb(var(--shadow)/0.45)] lg:flex"
          >
            Read the case study <ArrowRight strokeWidth={1.8} className="size-3.5" />
          </span>
        </div>

        <div className="mx-auto mt-8 grid max-w-[840px] gap-x-10 gap-y-4 sm:mt-10 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h3 className="text-card-title max-w-[18ch]">
              <span className="sr-only">{project.name}: </span>
              {project.title}
            </h3>
            <p className="text-body mt-2.5 max-w-[30rem] text-graphite">{project.description}</p>
          </div>
          <div className="flex flex-col gap-3 lg:items-end lg:pt-1">
            <p className="text-small text-graphite">
              {project.name} • {project.year}
            </p>
            <ul className="pill-group lg:justify-end" aria-label="Tags">
              <li className="is-primary">Case study</li>
              {project.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
