import { useState, useEffect } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
  ChevronDown,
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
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

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <DropdownMenu key={item.id}>
                <DropdownMenuTrigger asChild>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 cubic-bezier(0.4, 0, 0.2, 1) flex items-center gap-1 ${
                      activeSection === item.id
                        ? 'text-[#0066FF] bg-blue-50 dark:bg-blue-900/20'
                        : 'text-gray-700 dark:text-gray-300 hover:text-[#0066FF] hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="w-3 h-3 opacity-50" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  className="w-56 animate-in fade-in-0 zoom-in-95 duration-200"
                >
                  <DropdownMenuItem onClick={() => scrollToSection(item.id)}>
                    <item.icon className="w-4 h-4 mr-2" />
                    Vezi secțiunea {item.label}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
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
              className="text-gray-600 dark:text-gray-400"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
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
                        onClick={() => {
                          scrollToSection(item.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                          activeSection === item.id
                            ? 'bg-blue-50 dark:bg-blue-900/20 text-[#0066FF]'
                            : 'hover:bg-gray-100 dark:hover:bg-gray-800'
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
      </div>
    </header>
  );
}
