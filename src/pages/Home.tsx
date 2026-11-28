import Hero from '@/sections/Hero';
import About from '@/sections/About';
import LogoStrip from '@/sections/LogoStrip';
import Products from '@/sections/Products';
import Projects from '@/sections/Projects';
import Experience from '@/sections/Experience';
import Events from '@/sections/Events';
import Activities from '@/sections/Activities';
import Training from '@/sections/Training';
import Awards from '@/sections/Awards';
import { Education, Research, Skills } from '@/sections/Profile';
import { GalleryStrip, Writing } from '@/sections/Previews';
import { useDocumentTitle } from '@/lib/useDocumentTitle';

export default function Home() {
  useDocumentTitle();
  return (
    <>
      <Hero />
      <About />
      <LogoStrip />
      <Products />
      <Projects />
      <Experience />
      <Events />
      <Activities />
      <Training />
      <Awards />
      <Research />
      <Skills />
      <Education />
      <Writing />
      <GalleryStrip />
    </>
  );
}
