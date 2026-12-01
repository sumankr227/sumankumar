import { projects } from "@/content/projects";
import { ProjectPanel } from "./project-panel";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="container-site pt-16 sm:pt-20 lg:pt-12">
      <div className="mb-6 flex items-end justify-between gap-6 sm:mb-8">
        <h2 id="work-title" className="text-micro text-graphite">
          Selected case studies
        </h2>
        <p className="text-micro text-graphite">{String(projects.length).padStart(2, "0")} projects</p>
      </div>
      <ul className="flex flex-col gap-6 sm:gap-8 lg:gap-10">
        {projects.map((p, i) => (
          <ProjectPanel key={p.slug} project={p} priority={i === 0} />
        ))}
      </ul>
    </section>
  );
}
