import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";

/** End-of-story note and a centred "Up next" card. */
export function NextProject({ project }: { project: Project }) {
  return (
    <section aria-label="Up next" className="container-site pt-24 sm:pt-32">
      <p className="text-small text-center text-graphite">End of case study. Thanks for reading — stay curious.</p>
      <Link
        href={`/work/${project.slug}`}
        className="project-card tap-feedback mx-auto mt-6 block max-w-[46rem] rounded-[28px] border border-hairline-strong bg-paper p-5 text-center transition-colors hover:border-ink sm:p-8"
      >
        <div
          className="project-media relative mx-auto max-w-[34rem] overflow-hidden rounded-xl"
          style={{ aspectRatio: `${project.cover.width} / ${project.cover.height}` }}
        >
          <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width: 640px) 544px, 88vw" quality={80} className="object-cover" />
        </div>
        <p className="text-small mt-6 text-graphite">Up next</p>
        <h2 className="mt-1 font-display text-[22px] leading-snug font-semibold text-ink-strong sm:text-[26px]">
          {project.name} — {project.title}
        </h2>
      </Link>
    </section>
  );
}
