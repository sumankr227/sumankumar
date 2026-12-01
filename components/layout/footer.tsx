import { site } from "@/content/site";

const links = [
  { label: "LinkedIn", href: site.contact.linkedin },
  { label: "Behance", href: site.contact.behance },
  { label: "Email", href: `mailto:${site.contact.email}` },
  { label: "Résumé", href: site.resumeUrl },
];

export function Footer() {
  return (
    <footer className="container-site">
      <div className="flex flex-col gap-6 border-t border-hairline py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-meta text-graphite">
          © {site.copyrightYear} {site.name} · {site.location}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-body-s">
          {links.map((l) => {
            const external = l.href.startsWith("http");
            return (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="link-underline decoration-transparent hover:decoration-current"
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {l.label}
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
