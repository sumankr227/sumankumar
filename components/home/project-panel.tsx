import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/content/types";
import { Reveal } from "@/components/motion/reveal";

/**
 * Large project panel (Sam Mei–inspired): a soft white-to-grey sheet with a thin border,
 * the cover centred with a soft shadow, title + one-liner on the left and
 * "Category • Year" with a joined tag group on the right.
 * On hover the cover lifts and a "View case study" chip appears.
 * The cover shares a view-transition name with the case-study hero, so it morphs between pages.
 */
export function ProjectPanel({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { cover } = project;
  const tags = ["Case study", ...project.tags];
  return (
    <Reveal as="li">
      <Link
        href={`/work/${project.slug}`}
        className="project-panel tap-feedback group block rounded-[34px] border border-hairline bg-gradient-to-b from-paper to-surface px-4 pt-6 pb-8 sm:px-10 sm:pt-12 sm:pb-12 lg:px-16 lg:pt-16 lg:pb-14"
      >
        <div className="relative mx-auto max-w-[1040px]">
          <ViewTransition name={`cover-${project.slug}`} share="cover-morph" default="none">
            <div
              className="project-media relative overflow-hidden rounded-(--radius-media) bg-surface-strong"
              style={{ aspectRatio: `${cover.width} / ${cover.height}` }}
            >
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                sizes="(min-width: 1440px) 1040px, (min-width: 1024px) 76vw, 92vw"
                quality={85}
                className="object-cover"
                {...(priority ? { preload: true } : {})}
              />
            </div>
          </ViewTransition>
          <span
            aria-hidden="true"
            className="project-chip pointer-events-none absolute inset-x-0 bottom-6 mx-auto hidden w-fit items-center gap-2 rounded-full border border-hairline bg-paper px-4 py-2 text-[14px] font-medium shadow-[0_8px_24px_-10px_rgb(20_22_23/0.35)] lg:flex"
          >
            View case study <ArrowRight strokeWidth={1.6} className="size-3.5" />
          </span>
        </div>

        <div className="mx-auto mt-8 grid max-w-[880px] gap-x-10 gap-y-4 sm:mt-10 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h3 className="text-card-title">
              <span className="sr-only">{project.name} — </span>
              {project.title}
            </h3>
            <p className="text-body mt-3 max-w-[34rem] text-graphite">{project.description}</p>
          </div>

          <div className="flex flex-col gap-3 lg:items-end lg:pt-1.5">
            <p className="text-body-s text-graphite">
              <span className="font-medium text-ink">{project.name}</span> • {project.year}
            </p>
            <ul className="flex flex-wrap lg:justify-end" aria-label="Tags">
              {tags.map((t, i) => (
                <li
                  key={t}
                  className={`relative -ml-px inline-flex h-8 items-center border px-3.5 text-[13.5px] first:ml-0 first:rounded-l-full last:rounded-r-full ${
                    i === 0
                      ? "z-10 rounded-full border-accent/30 bg-accent/8 text-accent"
                      : "border-hairline bg-paper text-ink/80"
                  }`}
                >
                  {t}
                </li>
              ))}
            </ul>
            <span className="project-cta inline-flex items-center gap-2 text-[15px] font-medium text-graphite lg:hidden">
              View case study <ArrowRight aria-hidden="true" strokeWidth={1.6} className="size-4" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
