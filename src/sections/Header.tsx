import { useState, useEffect } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Menu,
  Search,
  Sun,
  Moon,
  HardHat,
  FileText,
  ClipboardCheck,
  Settings,
  Users,
  CheckCircle,
  Cpu,
  Calculator,
  Triangle,
  Circle,
  Square,
} from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  scrollToSection: (sectionId: string) => void;
}

const navItems = [
  { id: 'legislatie', label: 'Legislație', icon: FileText },
  { id: 'avize', label: 'Avize și Autorizații', icon: ClipboardCheck },
  { id: 'proiectare', label: 'Proiectare', icon: Settings },
  { id: 'management', label: 'Management', icon: Users },
  { id: 'receptie', label: 'Recepție', icon: CheckCircle },
  { id: 'instrumente', label: 'Instrumente', icon: Cpu },
  { id: 'resurse', label: 'Resurse', icon: Calculator },
];

export function Header({ activeSection, scrollToSection }: HeaderProps) {
  const { setTheme, resolvedTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/20 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.08)]'
            : 'bg-white/60 backdrop-blur-sm'
        }`}
      >
        {/* Gradient subtil în spatele headerului */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 via-transparent to-purple-50/50 pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2 group"
          >
            <div className="relative w-10 h-10 flex items-center justify-center">
              <Triangle className="w-5 h-5 text-[#0066FF] absolute -top-0.5 left-1/2 -translate-x-1/2" />
              <Circle className="w-3 h-3 text-[#00CC99] absolute top-1/2 left-1 -translate-y-1/2" />
              <Square className="w-3 h-3 text-[#FF6B35] absolute top-1/2 right-1 -translate-y-1/2 rotate-12" />
              <div className="w-2 h-2 bg-[#7B2CBF] rounded-full absolute bottom-1 left-1/2 -translate-x-1/2" />
            </div>
            <div className="hidden sm:block text-left">
              <span className="font-bold text-sm lg:text-base text-gray-900 dark:text-white leading-tight block">
                Portal Construcții
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                România
              </span>
            </div>
          </button>

          {/* Desktop Navigation - FĂRĂ DROPDOWN, direct link */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                      activeSection === item.id
                        ? 'text-blue-600 bg-gradient-to-r from-blue-50 to-cyan-50 shadow-[0_0_15px_rgba(59,130,246,0.25)] border border-blue-100'
                        : 'text-gray-600 hover:text-blue-600 hover:bg-white/60 hover:shadow-[0_0_10px_rgba(59,130,246,0.1)]'
                    }`}
                  >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <div className={`hidden md:flex items-center transition-all duration-300 ${isSearchOpen ? 'w-64' : 'w-auto'}`}>
              {isSearchOpen ? (
                <div className="relative w-full">
                  <Input
                    type="text"
                    placeholder="Caută în portal..."
                    className="w-full pr-8"
                    autoFocus
                    onBlur={() => setIsSearchOpen(false)}
                  />
                  <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSearchOpen(true)}
                  className="text-gray-600 dark:text-gray-400"
                >
                  <Search className="w-5 h-5" />
                </Button>
              )}
            </div>

            {/* Theme toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className={`transition-all duration-300 ${
                resolvedTheme === 'dark' 
                  ? 'text-yellow-400 hover:text-yellow-300' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              {resolvedTheme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>

            {/* Mobile menu */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col gap-4 mt-8">
                  <div className="flex items-center gap-2 mb-4">
                    <HardHat className="w-8 h-8 text-[#0066FF]" />
                    <span className="font-bold text-lg">Portal Construcții</span>
                  </div>
                  
                  <div className="relative">
                    <Input
                      type="text"
                      placeholder="Caută în portal..."
                      className="w-full pr-8"
                    />
                    <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>

                  <nav className="flex flex-col gap-2">
                    {navItems.map((item) => (
                      <button
                          key={item.id}
                          onClick={() => scrollToSection(item.id)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                            activeSection === item.id
                              ? 'text-blue-600 bg-gradient-to-r from-blue-50 to-cyan-50 shadow-[0_0_15px_rgba(59,130,246,0.25)] border border-blue-100'
                              : 'text-gray-600 hover:text-blue-600 hover:bg-white/60 hover:shadow-[0_0_10px_rgba(59,130,246,0.1)]'
                          }`}
                        >
                        <item.icon className="w-5 h-5" />
                        {item.label}
                      </button>
                    ))}
                  </nav>

                  <div className="mt-auto pt-4 border-t">
                    <Button
                      variant="outline"
                      className="w-full flex items-center gap-2"
                      onClick={toggleTheme}
                    >
                      {resolvedTheme === 'dark' ? (
                        <>
                          <Sun className="w-4 h-4" />
                          Mod luminos
                        </>
                      ) : (
                        <>
                          <Moon className="w-4 h-4" />
                          Mod întunecat
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      
    </header>
  );
}
