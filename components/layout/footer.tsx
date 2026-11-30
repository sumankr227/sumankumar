import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="container-site">
      <div className="grid-site gap-y-10 border-t border-ink pt-10 pb-8">
        <div className="col-span-full lg:col-span-4">
          <p className="font-sans text-[15px] font-semibold uppercase tracking-[0.08em]">{site.wordmark}</p>
          <p className="text-body-s mt-3 text-graphite">{site.centralIdea}</p>
        </div>
        <nav aria-label="Footer" className="col-span-2 sm:col-span-3 lg:col-span-3 lg:col-start-7">
          <ul className="text-body-s space-y-2">
            <li><Link className="link-underline decoration-transparent hover:decoration-current" href="/#work">Work</Link></li>
            <li><Link className="link-underline decoration-transparent hover:decoration-current" href="/#about">About</Link></li>
            <li><Link className="link-underline decoration-transparent hover:decoration-current" href="/#contact">Contact</Link></li>
          </ul>
        </nav>
        <div className="text-meta col-span-full flex flex-wrap items-center justify-between gap-4 pt-6 text-graphite lg:pt-12">
          <span>© {site.copyrightYear} {site.name}</span>
          <span>{site.location}</span>
          <a href="#main" className="tap-feedback hover:text-ink">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
