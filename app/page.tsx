import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Notes from "@/components/Notes";
import Works from "@/components/Works";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Works />
      <Notes />
      <Contact />
    </main>
  );
}
