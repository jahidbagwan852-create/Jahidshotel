import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { SpecialsSection } from './components/SpecialsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyUsSection } from './components/WhyUsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#fcfaf5] text-[#1d1b18]">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <SpecialsSection />
        <MenuSection />
        <WhyUsSection />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
