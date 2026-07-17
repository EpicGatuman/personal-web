import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Intro } from "@/components/intro";
import { Work } from "@/components/work";
import { Experience } from "@/components/experience";
import { Education } from "@/components/education";
import { Awards } from "@/components/awards";
import { Skills } from "@/components/skills";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="relative">
        <Hero />
        <Intro />
        <Work />
        <Experience />
        <Education />
        <Awards />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
