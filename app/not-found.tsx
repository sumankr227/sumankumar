import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="container-site flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
        <p className="text-label">404</p>
        <h1 className="text-title mt-3">
          This page doesn&rsquo;t exist<span className="text-accent">?</span>
        </h1>
        <p className="text-lead mt-4 max-w-[34rem] text-graphite">Every project starts with a question — this one has no answer here.</p>
        <Link href="/" className="mt-8 rounded-full border border-hairline-strong px-5 py-2 text-[15px] font-normal text-ink-strong transition-colors hover:border-ink">
          Back to the homepage
        </Link>
      </main>
      <Footer />
    </>
  );
}
