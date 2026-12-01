import { projects } from "@/content/projects";
import { ProjectPanel } from "./project-panel";

/** The five case studies. No visible heading — the first panel meets the portrait directly. */
export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="container-site">
      <h2 id="work-title" className="sr-only">
        Selected case studies
      </h2>
      <ul className="flex flex-col gap-8 sm:gap-12 lg:gap-16">
        {projects.map((p, i) => (
          <ProjectPanel key={p.slug} project={p} priority={i === 0} />
        ))}
      </ul>
    </section>
  );
}
