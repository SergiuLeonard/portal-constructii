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
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 text-foreground relative overflow-hidden">
    {/* Gradient overlay pentru adâncime */}
    <div className="fixed inset-0 bg-gradient-to-tr from-blue-100/20 via-transparent to-purple-100/20 pointer-events-none" />
    <div className="fixed top-0 left-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl pointer-events-none" />
    <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl pointer-events-none" />
    
    <div className="relative z-10">
      <Header activeSection={activeSection} scrollToSection={scrollToSection} />
      <main>
          <section id="home">
            <Hero scrollToSection={scrollToSection} />
          </section>
          <ThematicCards scrollToSection={scrollToSection} />
          <section id="legislatie">
            <Legislatie />
          </section>
          <section id="avize" className="bg-gradient-to-b from-transparent via-cyan-50/30 to-transparent">
            <Avize />
          </section>
          <section id="proiectare">
            <Proiectare />
          </section>
          <section id="management" className="bg-gradient-to-b from-transparent via-purple-50/30 to-transparent">
            <Management />
          </section>
          <section id="receptie">
            <Receptie />
          </section>
          <section id="instrumente" className="bg-gradient-to-b from-transparent via-violet-50/30 to-transparent">
            <Instrumente />
          </section>
          <section id="resurse">
            <Resurse />
          </section>
        </main>
      <Footer />
      <Toaster />
    </div>
  </div>
</ThemeProvider>
  );
}

export default App;
