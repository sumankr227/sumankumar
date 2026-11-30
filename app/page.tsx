import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/home/hero";
import { Introduction } from "@/components/home/introduction";
import { ProjectIndex } from "@/components/home/project-index";
import { HowIThink } from "@/components/home/how-i-think";
import { Experience } from "@/components/home/experience";
import { Contact } from "@/components/home/contact";
import { projects } from "@/content/projects";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Introduction />
        <ProjectIndex projects={projects} />
        <HowIThink />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
