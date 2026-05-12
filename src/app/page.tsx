import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Manifesto } from "@/components/manifesto";
import { Terminal } from "@/components/terminal";
import { Work } from "@/components/work";
import { Honours } from "@/components/honours";
import { Education } from "@/components/education";
import { Stack } from "@/components/stack";
import { Now } from "@/components/now";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Starfield } from "@/components/starfield";
import { Ticker } from "@/components/ticker";

export default function Home() {
  return (
    <>
      <Starfield />
      <Nav />
      <main className="relative pb-10">
        <Hero />
        <Manifesto />
        <Terminal />
        <Work />
        <Honours />
        <Education />
        <Stack />
        <Now />
        <Contact />
      </main>
      <Footer />
      <Ticker />
    </>
  );
}
