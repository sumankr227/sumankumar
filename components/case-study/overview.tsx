import type { Project } from "@/content/types";
import { Reveal } from "@/components/motion/reveal";

/** The question that started the project, followed by Problem | Solution — as on the previous portfolio. */
export function Overview({ project }: { project: Project }) {
  const { problem, solution } = project.caseStudy.overview;
  const q = project.question.trimEnd();
  return (
    <section aria-label="Overview" className="container-site pt-20 sm:pt-28">
      <div className="grid-site gap-y-12">
        <div className="col-span-full lg:col-span-10 lg:col-start-2">
          <p className="text-micro text-graphite">The question</p>
          <Reveal as="p" className="text-statement mt-4 italic">
            {q.endsWith("?") ? (
              <>
                {q.slice(0, -1)}
                <span className="not-italic" style={{ color: project.accent }}>
                  ?
                </span>
              </>
            ) : (
              q
            )}
          </Reveal>
        </div>
        <div className="col-span-full grid gap-10 border-t border-hairline pt-10 sm:grid-cols-2 sm:gap-12 lg:col-span-10 lg:col-start-2">
          <div>
            <h2 className="text-h3">Problem</h2>
            <p className="text-body mt-3 text-graphite">{problem}</p>
          </div>
          <div>
            <h2 className="text-h3">Solution</h2>
            <p className="text-body mt-3 text-graphite">{solution}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
