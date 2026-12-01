import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNextProject, getProject, projects } from "@/content/projects";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CaseHero } from "@/components/case-study/case-hero";
import { Overview } from "@/components/case-study/overview";
import { ChapterMenu, ChapterNav } from "@/components/case-study/chapter-nav";
import { BlockView } from "@/components/case-study/blocks";
import { NextProject } from "@/components/case-study/next-project";
import { Contact } from "@/components/home/contact";
import { Reveal } from "@/components/motion/reveal";

// Unknown slugs fall through to notFound() below (dynamicParams is not supported with cacheComponents).
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Not found" };
  const title = `${project.name} — ${project.title}`;
  return {
    title,
    description: project.description,
    openGraph: {
      title,
      description: project.description,
      type: "article",
      images: [{ url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt }],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { chapters } = project.caseStudy;
  const toc = chapters.map((c) => ({ id: c.id, title: c.title }));

  return (
    <>
      <Header />
      <main id="main">
        <article>
          <CaseHero project={project} />
          <Overview project={project} />

          <div className="container-site pt-16 sm:pt-24">
            <div className="grid-site gap-y-10">
              <aside className="col-span-full lg:col-span-3">
                <div className="lg:hidden">
                  <ChapterMenu items={toc} />
                </div>
                <div className="hidden h-full lg:block">
                  <ChapterNav items={toc} accent={project.accent} />
                </div>
              </aside>

              <div className="col-span-full lg:col-span-9">
                {chapters.map((chapter, i) => (
                  <section
                    key={chapter.id}
                    id={chapter.id}
                    aria-labelledby={`${chapter.id}-title`}
                    className="border-t border-hairline pt-10 pb-20 first:border-t-0 first:pt-0 sm:pb-28"
                  >
                    <p className="text-micro" style={{ color: project.accent }}>
                      Chapter {String(i + 1).padStart(2, "0")}
                    </p>
                    <Reveal as="h2" className="text-h2 mt-3 max-w-[24ch]">
                      <span id={`${chapter.id}-title`}>{chapter.title}</span>
                    </Reveal>
                    {chapter.lead && <p className="text-lead mt-5 max-w-[42rem]">{chapter.lead}</p>}
                    <div className="mt-10 space-y-12 sm:space-y-14">
                      {chapter.blocks.map((block, j) => (
                        <BlockView key={j} block={block} accent={project.accent} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </article>

        <NextProject project={getNextProject(project.slug)} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
