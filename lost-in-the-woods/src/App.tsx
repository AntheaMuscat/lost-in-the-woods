import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { TrailerFull } from "./components/TrailerFull";
import { Story } from "./components/Story";
import { Characters } from "./components/Characters";
import { Features } from "./components/Features";
import { World } from "./components/World";
import { Gallery } from "./components/Gallery";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { useReveal } from "./hooks/useReveal";

export default function App() {
  useReveal();

  return (
    <main>
      <Navigation />
      <Hero />
      <TrailerFull />
      <Story />
      <Characters />
      <Features />
      <World />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
