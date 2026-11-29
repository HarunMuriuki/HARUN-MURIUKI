import GraphField from "@/sections/GraphField";
import Nav from "@/sections/Nav";
import Hero from "@/sections/Hero";
import Stack from "@/sections/Stack";
import About from "@/sections/About";
import Pipeline from "@/sections/Pipeline";
import Experience from "@/sections/Experience";
import Projects from "@/sections/Projects";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <main className="relative">
      <GraphField />
      <Nav />
      <Hero />
      <Experience />
      <About />
      <Stack />
      <Projects />

      <Pipeline />
      <Contact />
    </main>
  );
}
