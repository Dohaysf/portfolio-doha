
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Projets from "@/components/Projets";
import Contact from "@/components/Contact";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      {/* NAVIGATION */}
      <Navbar />

      {/* HERO SECTION */}
      <Hero />

      <main>
        {/* ABOUT SECTION */}
        <Section
          id="about"
          titre="About me"
        >
          <Reveal>
            <About />
          </Reveal>
        </Section>

        {/* PROJECTS SECTION */}
        <Section
          id="projects"
          titre="Selected projects"
        >
          <Reveal>
            <Projets />
          </Reveal>
        </Section>

        {/* SKILLS SECTION */}
        <Section
          id="skills"
          titre="Technical skills"
        >
          <Reveal>
            <Skills />
          </Reveal>
        </Section>

        {/* EXPERIENCE & EDUCATION */}
        <Section
          id="journey"
          titre="My journey"
        >
          <Reveal>
            <Experience />
          </Reveal>
        </Section>

        {/* CONTACT SECTION */}
        <Section
          id="contact"
          titre="Let's connect"
        >
          <Reveal>
            <Contact />
          </Reveal>
        </Section>
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
}
