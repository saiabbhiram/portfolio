import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Credentials } from '@/components/Credentials';
import { CustomCursor } from '@/components/CustomCursor';
import { Experience } from '@/components/Experience';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { Navbar } from '@/components/Navbar';
import { PortfolioEffects } from '@/components/PortfolioEffects';
import { Preloader } from '@/components/Preloader';
import { TechStack } from '@/components/TechStack';

export default function HomePage() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <PortfolioEffects />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <TechStack />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
