import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Interlude from "@/components/Interlude";
import Music from "@/components/Music";
import Notes from "@/components/Notes";
import Portal from "@/components/Portal";
import Projects from "@/components/Projects";
import Visuals from "@/components/Visuals";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Portal />
      <About />
      <Visuals />
      <Music />
      <Projects />
      <Interlude />
      <Notes />
      <Contact />
    </main>
  );
}
