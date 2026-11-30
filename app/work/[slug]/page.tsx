import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { QuestionText } from "@/components/ui/question-text";

/**
 * Temporary case-study placeholder so homepage links resolve.
 * The full case-study framework is built in a later task.
 */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project?.name ?? "Not found" };
}

export default async function CaseStudyPlaceholder({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <Header />
      <main id="main" className="container-site pt-[calc(var(--header-h)+64px)] pb-(--section-gap)">
        <div className="grid-site gap-y-6">
          <p className="text-micro col-span-full text-graphite lg:col-span-3">
            Case study {project.number} / {String(projects.length).padStart(2, "0")}
          </p>
          <div className="col-span-full lg:col-span-8 lg:col-start-4">
            <p className="text-display-l italic">
              <QuestionText text={project.fullQuestion} />
            </p>
            <h1 className="text-h1 mt-8">{project.name}</h1>
            <p className="text-meta mt-4 text-graphite">{project.disciplines.join(" / ")}</p>
            {project.disclaimer && (
              <p className="text-meta mt-6 inline-block bg-raised px-3 py-2 text-graphite">{project.disclaimer}</p>
            )}
            <p className="text-lead mt-12 border-t border-hairline pt-6 text-graphite">
              This case study is being prepared.
            </p>
            <Link href="/#work" className="link-underline mt-6 inline-block">
              ← Back to selected work
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
