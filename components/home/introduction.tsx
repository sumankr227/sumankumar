import { site } from "@/content/site";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/motion/reveal";
import { Pending } from "@/components/ui/pending";

/** (01) Introduction — the central idea, followed by the five attributes. */
export function Introduction() {
  return (
    <section aria-labelledby="intro-label" className="container-site section-gap">
      <div className="grid-site gap-y-8">
        <div className="col-span-full lg:col-span-3">
          <SectionLabel id="intro-label" index="01" label="Introduction" />
        </div>
        <div className="col-span-full lg:col-span-8 lg:col-start-4">
          <Reveal as="p" className="text-statement">
            {site.centralIdea}{" "}
            <span className="text-graphite">{site.intro.text}</span>
          </Reveal>
          {site.intro.draft && <Pending label="Draft copy" className="mt-4" />}

          <ul className="text-meta mt-12 flex flex-wrap border-t border-hairline">
            {site.attributes.map((a) => (
              <li
                key={a}
                className="border-b border-hairline py-3 pr-6 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0"
              >
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
