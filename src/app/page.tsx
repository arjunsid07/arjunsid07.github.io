import Providers from "@/components/Providers";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import { AmbientBlobs, Cursor, ScrollProgress } from "@/components/ui";
import { CruiseRocket, SpaceBackground } from "@/components/Space";

export default function Home() {
  return (
    <Providers>
      <Preloader />
      <Cursor />
      <ScrollProgress />
      <div className="grain" aria-hidden />
      <SpaceBackground />
      <AmbientBlobs />
      <CruiseRocket />
      <Nav />
      <main className="relative overflow-x-clip">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
      </main>
    </Providers>
  );
}
