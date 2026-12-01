import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="container-site flex min-h-[70vh] flex-col justify-center pt-(--header-h)">
        <p className="text-micro text-graphite">404</p>
        <h1 className="text-display-l mt-4 max-w-[14ch]">
          This page doesn&rsquo;t exist<span className="text-accent">?</span>
        </h1>
        <p className="text-lead mt-6 text-graphite">Every project starts with a question — but this one has no answer here.</p>
        <Link href="/" className="link-underline mt-8 w-fit">
          Back to the homepage
        </Link>
      </main>
      <Footer />
    </>
  );
}
