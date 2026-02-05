import { useEffect, useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { 
  ArrowRight, 
  Calculator, 
  BookOpen, 
  Map,
  Building2
} from 'lucide-react';

interface HeroProps {
  scrollToSection: (sectionId: string) => void;
}

interface StatProps {
  value: number;
  suffix: string;
  label: string;
}

function AnimatedStat({ value, suffix, label }: StatProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-white">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm text-white/80 mt-1">{label}</div>
    </div>
  );
}

export function Hero({ scrollToSection }: HeroProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-hero" />
      
      {/* Overlay pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium mb-8">
          <Building2 className="w-4 h-4" />
          Platformă educațională pentru profesioniști
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
          Construiește cu încredere în România
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-white/90 mb-4 max-w-3xl mx-auto">
          De la legislație la execuție, tot ce ai nevoie într-un singur portal
        </p>
        
        <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
          Platformă educațională pentru profesioniști și investitori în construcții și instalații
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button
            size="lg"
            onClick={() => scrollToSection('legislatie')}
            className="bg-white text-[#0066FF] hover:bg-white/90 px-8 py-6 text-lg font-semibold rounded-xl shadow-xl transition-all hover:scale-105"
          >
            <Map className="w-5 h-5 mr-2" />
            Explorează harta procesului
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection('resurse')}
            className="border-2 border-white text-white hover:bg-white/20 px-8 py-6 text-lg font-semibold rounded-xl transition-all"
          >
            <Calculator className="w-5 h-5 mr-2" />
            Calculatoare tehnice
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection('legislatie')}
            className="border-2 border-white/50 text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold rounded-xl transition-all"
          >
            <BookOpen className="w-5 h-5 mr-2" />
            Normative actualizate
          </Button>
        </div>

        {/* Stats bar */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <AnimatedStat 
              value={250} 
              suffix="+" 
              label="Normative indexate" 
            />
            <AnimatedStat 
              value={12} 
              suffix="" 
              label="Calculatoare disponibile" 
            />
            <AnimatedStat 
              value={7} 
              suffix="" 
              label="Zile de la ultima actualizare" 
            />
            <AnimatedStat 
              value={15000} 
              suffix="+" 
              label="Utilizatori activi" 
            />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/70 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
