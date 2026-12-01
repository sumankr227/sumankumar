import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNextProject, getProject, projects } from "@/content/projects";
import type { Chapter } from "@/content/types";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CaseHero } from "@/components/case-study/case-hero";
import { CaseOverview } from "@/components/case-study/case-overview";
import { SectionBar } from "@/components/case-study/section-bar";
import { BlockView } from "@/components/case-study/blocks";
import { NextProject } from "@/components/case-study/next-project";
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

/** Short label for the floating bar: explicit `short`, else the title up to " and "/"—", trimmed. */
function shortLabel(c: Chapter) {
  if (c.short) return c.short;
  const base = c.title.split(/ and | — |: /)[0];
  const words = base.split(" ");
  return words.length > 4 ? words.slice(0, 3).join(" ") : base;
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { chapters } = project.caseStudy;
  const barItems = [{ id: "overview", label: "Overview" }, ...chapters.map((c) => ({ id: c.id, label: shortLabel(c) }))];

  return (
    <>
      <Header />
      <main id="main">
        <article>
          <CaseHero project={project} />
          <CaseOverview project={project} />

          {chapters.map((chapter, i) => (
            <section key={chapter.id} id={chapter.id} aria-labelledby={`${chapter.id}-title`} className="scroll-mt-20 pt-24 sm:pt-32">
              {/* Section header band */}
              <div className="mx-auto max-w-[82rem] px-2 sm:px-6">
                <div className="rounded-[20px] border-y border-hairline-strong bg-gradient-to-r from-transparent via-surface to-transparent px-5 py-7 sm:px-12 sm:py-9">
                  <div className="mx-auto max-w-[70rem]">
                    <p className="flex items-center gap-2 text-[14px] font-normal text-graphite">
                      <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: project.accent }} />
                      Chapter {String(i + 1).padStart(2, "0")}
                    </p>
                    <Reveal as="h2" className="text-section mt-2 max-w-[30ch]">
                      <span id={`${chapter.id}-title`}>{chapter.title}</span>
                    </Reveal>
                    {chapter.lead && <p className="text-body mt-2 max-w-[52rem] text-graphite">{chapter.lead}</p>}
                  </div>
                </div>
              </div>

              <div className="container-site mt-12 space-y-14 sm:mt-16 sm:space-y-20">
                {chapter.blocks.map((block, j) => (
                  <BlockView key={j} block={block} accent={project.accent} />
                ))}
              </div>
            </section>
          ))}
        </article>

        <NextProject project={getNextProject(project.slug)} />
      </main>
      <Footer />
      <SectionBar items={barItems} />
    </>
  );
}
