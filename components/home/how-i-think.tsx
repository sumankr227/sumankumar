import { site } from "@/content/site";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/motion/reveal";
import { Pending } from "@/components/ui/pending";

/** (03) How I think — four principles, each grounded in documented project work. */
export function HowIThink() {
  return (
    <section id="about" aria-labelledby="think-label" className="container-site section-gap">
      <div className="grid-site gap-y-10">
        <div className="col-span-full lg:col-span-3">
          <SectionLabel id="think-label" index="03" label="How I think" />
          {site.principles.draft && <Pending label="Draft copy" className="mt-4" />}
        </div>
        <ol className="col-span-full grid grid-cols-1 gap-x-(--gutter) gap-y-10 sm:grid-cols-2 lg:col-span-9 lg:col-start-4 lg:grid-cols-4">
          {site.principles.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 0.06} className="border-t border-hairline pt-5">
              <span className="text-meta text-graphite">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-h3 mt-6 lg:mt-10">{item.title}</h3>
              <p className="text-body-s mt-3 text-graphite">{item.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
