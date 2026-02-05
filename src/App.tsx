import { useState, useEffect } from 'react';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Header } from '@/sections/Header';
import { Hero } from '@/sections/Hero';
import { ThematicCards } from '@/sections/ThematicCards';
import { Legislatie } from '@/sections/Legislatie';
import { Avize } from '@/sections/Avize';
import { Proiectare } from '@/sections/Proiectare';
import { Management } from '@/sections/Management';
import { Receptie } from '@/sections/Receptie';
import { Instrumente } from '@/sections/Instrumente';
import { Resurse } from '@/sections/Resurse';
import { Footer } from '@/sections/Footer';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        const sectionHeight = (section as HTMLElement).offsetHeight;
        const sectionId = section.getAttribute('id') || '';

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ThemeProvider defaultTheme="light" storageKey="portal-constructii-theme">
      <div className="min-h-screen bg-background text-foreground">
        <Header activeSection={activeSection} scrollToSection={scrollToSection} />
        <main>
          <section id="home">
            <Hero scrollToSection={scrollToSection} />
          </section>
          <ThematicCards scrollToSection={scrollToSection} />
          <section id="legislatie">
            <Legislatie />
          </section>
          <section id="avize" className="section-alt">
            <Avize />
          </section>
          <section id="proiectare">
            <Proiectare />
          </section>
          <section id="management" className="section-alt">
            <Management />
          </section>
          <section id="receptie">
            <Receptie />
          </section>
          <section id="instrumente" className="section-alt">
            <Instrumente />
          </section>
          <section id="resurse">
            <Resurse />
          </section>
        </main>
        <Footer />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;
