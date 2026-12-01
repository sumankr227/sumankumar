import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/home/hero";
import { ProjectCard } from "@/components/home/project-card";
import { ProjectRail } from "@/components/home/project-rail";
import { projects } from "@/content/projects";

export default function HomePage() {
  return (
    <>
      <Header />
      <ProjectRail />
      <main id="main">
        <Hero />
        <section id="work" aria-labelledby="work-title" className="container-site">
          <h2 id="work-title" className="sr-only">
            Selected case studies
          </h2>
          <ul className="flex flex-col gap-10 sm:gap-14 lg:gap-20">
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} priority={i === 0} />
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
