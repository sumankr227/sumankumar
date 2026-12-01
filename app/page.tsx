import { Header } from "@/components/layout/header";
import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";
import { About } from "@/components/home/about";
import { SayHi } from "@/components/home/say-hi";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <SelectedWork />
        <About />
      </main>
      <SayHi />
    </>
  );
}
