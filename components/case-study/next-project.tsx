import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/content/types";

export function NextProject({ project }: { project: Project }) {
  return (
    <section aria-label="Next case study" className="container-site section-gap">
      <Link
        href={`/work/${project.slug}`}
        className="project-panel tap-feedback group grid gap-6 rounded-(--radius-panel) bg-surface p-4 sm:p-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-10 lg:p-8"
      >
        <div className="order-2 px-1 lg:order-1 lg:px-2">
          <p className="text-micro text-graphite">Next case study · {project.number}</p>
          <p className="text-meta mt-4 text-graphite">{project.name}</p>
          <h2 className="text-card-title mt-2">{project.title}</h2>
          <p className="text-body mt-3 text-graphite">{project.description}</p>
          <span className="project-cta mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-graphite">
            View case study <ArrowRight aria-hidden="true" strokeWidth={1.6} className="size-4" />
          </span>
        </div>
        <div
          className="project-media relative order-1 overflow-hidden rounded-(--radius-media) lg:order-2"
          style={{ aspectRatio: `${project.cover.width} / ${project.cover.height}` }}
        >
          <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width: 1024px) 58vw, 96vw" quality={80} className="object-cover" />
        </div>
      </Link>
    </section>
  );
}
