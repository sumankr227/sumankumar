import { site } from "@/content/site";
import { SectionLabel } from "@/components/ui/section-label";
import { Pending } from "@/components/ui/pending";

/** (04) Experience snapshot — tabular on desktop, stacked on mobile. */
export function Experience() {
  return (
    <section aria-labelledby="exp-label" className="container-site section-gap">
      <div className="grid-site gap-y-8">
        <div className="col-span-full lg:col-span-3">
          <SectionLabel id="exp-label" index="04" label="Experience" />
        </div>

        <div className="col-span-full lg:col-span-9 lg:col-start-4">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Experience and education</caption>
            <thead className="text-micro hidden text-graphite sm:table-header-group">
              <tr className="border-b border-hairline">
                <th scope="col" className="pb-3 font-medium">Role</th>
                <th scope="col" className="pb-3 font-medium">Organisation</th>
                <th scope="col" className="pb-3 font-medium">Dates</th>
                <th scope="col" className="pb-3 text-right font-medium">Location</th>
              </tr>
            </thead>
            <tbody>
              {site.experience.map((e) => (
                <tr
                  key={`${e.role}-${e.dates}`}
                  className="grid grid-cols-1 border-b border-hairline py-4 sm:table-row sm:py-0"
                >
                  <th scope="row" className="text-body font-normal sm:py-5 sm:pr-4">
                    <span className="inline-flex flex-wrap items-center gap-2">
                      {e.role}
                      {e.role === "B.Des" && !site.degreeName && <Pending label="Degree" />}
                      {!e.confirmed && <Pending label="Include?" />}
                    </span>
                  </th>
                  <td className="text-body text-graphite sm:py-5 sm:pr-4 sm:text-ink">
                    {e.organisation}
                  </td>
                  <td className="text-meta text-graphite sm:py-5 sm:pr-4">{e.dates}</td>
                  <td className="text-meta hidden text-right text-graphite sm:table-cell sm:py-5">
                    {e.location}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
