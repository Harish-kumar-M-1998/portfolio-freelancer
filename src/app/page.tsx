import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import WhyMe from "@/components/sections/WhyMe";
import Contact from "@/components/sections/Contact";

/**
 * Main portfolio page — single-page layout with smooth-scrolling sections
 */
export default function Home() {
  return (
    <main>
      <Hero />
      <Projects />
      <Skills />
      <Services />
      <About />
      <WhyMe />
      <Contact />
    </main>
  );
}
