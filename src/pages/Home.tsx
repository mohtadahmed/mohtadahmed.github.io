import Hero from '@/sections/Hero';
import About from '@/sections/About';
import LogoStrip from '@/sections/LogoStrip';
import Products from '@/sections/Products';
import Projects from '@/sections/Projects';
import Experience from '@/sections/Experience';
import Activities from '@/sections/Activities';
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
      <Activities />
      <Awards />
      <Research />
      <Skills />
      <Education />
      <Writing />
      <GalleryStrip />
    </>
  );
}
