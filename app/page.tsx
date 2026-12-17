import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Navbar } from "@/components/navbar";
import { Onsite } from "@/components/onsite";
import { Projects } from "@/components/projects";
import { Rail } from "@/components/rail";
import { Skills } from "@/components/skills";
import { domains, technologies } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Navbar />
      <Rail />
      <main id="content" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee items={technologies} />
        <Marquee items={domains} reverse />
        <About />
        <Experience />
        <Onsite />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
