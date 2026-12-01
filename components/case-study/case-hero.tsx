import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowLeft } from "lucide-react";
import type { Project } from "@/content/types";
import { projects } from "@/content/projects";

export function CaseHero({ project }: { project: Project }) {
  const meta = [
    { label: "Year", value: project.year },
    { label: "Timeline", value: project.timeline },
    { label: "Context", value: project.context },
    ...(project.role ? [{ label: "Role", value: project.role }] : []),
    { label: "Disciplines", value: project.disciplines },
    ...(project.tools ? [{ label: "Tools", value: project.tools }] : []),
  ];

  return (
    <header className="container-site pt-[calc(var(--header-h)+32px)] sm:pt-[calc(var(--header-h)+48px)]">
      <Link href="/#work" className="tap-feedback text-meta inline-flex items-center gap-2 text-graphite hover:text-ink">
        <ArrowLeft aria-hidden="true" strokeWidth={1.6} className="size-3.5" /> All case studies
      </Link>

      <div className="grid-site mt-10 gap-y-10 sm:mt-14">
        <div className="col-span-full lg:col-span-8">
          <p className="text-meta text-graphite">
            Case study {project.number} / {String(projects.length).padStart(2, "0")} · {project.name}
          </p>
          <h1 className="text-display-l mt-4">{project.title}</h1>
          <p className="text-lead mt-6 max-w-[40rem] text-graphite">{project.description}</p>
        </div>

        <dl className="col-span-full grid grid-cols-2 gap-x-6 gap-y-5 border-t border-hairline pt-6 sm:grid-cols-3 lg:col-span-4 lg:col-start-9 lg:grid-cols-1 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="text-micro text-graphite">{m.label}</dt>
              <dd className="text-body-s mt-1">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ViewTransition name={`cover-${project.slug}`} share="cover-morph" default="none">
        <div
          className="relative mt-12 overflow-hidden rounded-(--radius-panel) bg-surface sm:mt-16"
          style={{ aspectRatio: `${project.cover.width} / ${project.cover.height}` }}
        >
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1440px) 1280px, 96vw"
            quality={85}
            className="object-cover"
          />
        </div>
      </ViewTransition>

      {project.notice && (
        <p className="text-caption mt-4 text-graphite" role="note">
          {project.notice}
        </p>
      )}
    </header>
  );
}
