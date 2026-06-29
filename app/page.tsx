import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Brands from '@/components/sections/Brands';
import Services from '@/components/sections/Services';
import Gallery from '@/components/sections/Gallery';
import Contact from '@/components/sections/Contact';
import FloatingCTA from '@/components/ui/FloatingCTA';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Brands />
      <Services />
      <Gallery />
      <Contact />
      <Footer />
      <FloatingCTA />
    </main>
  );
}
