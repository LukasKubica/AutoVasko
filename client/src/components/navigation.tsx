import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Wrench, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { href: "/#domov", label: "Domů" },
    { href: "/#sluzby", label: "Služby" },
    { href: "/#o-nas", label: "O nás" },
    { href: "/#recenze", label: "Recenze" },
    { href: "/#kontakt", label: "Kontakt" },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-white/20' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center cursor-pointer group">
              <div className="relative">
                <div className="absolute inset-0 bg-accent/20 rounded-lg blur-lg group-hover:blur-xl transition-all duration-300"></div>
                <div className="relative bg-gradient-to-br from-accent to-accent/80 p-2 rounded-lg shadow-lg">
                  <Wrench className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="ml-3">
                <span className={`text-2xl font-bold transition-colors duration-300 ${
                  isScrolled ? 'text-gray-900' : 'text-white'
                }`}>
                  Autoservis
                </span>
                <span className="text-2xl font-bold text-accent ml-1">Vaško</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-medium transition-all duration-300 hover:scale-105 relative group ${
                  isScrolled 
                    ? 'text-gray-700 hover:text-accent' 
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className={`transition-colors duration-300 ${
                    isScrolled 
                      ? 'text-gray-700 hover:text-accent hover:bg-accent/10' 
                      : 'text-white hover:text-accent hover:bg-white/10'
                  }`}
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent className="bg-white/95 backdrop-blur-md">
                <div className="flex flex-col space-y-6 mt-8">
                  <div className="flex items-center mb-8">
                    <div className="relative">
                      <div className="absolute inset-0 bg-accent/20 rounded-lg blur-lg"></div>
                      <div className="relative bg-gradient-to-br from-accent to-accent/80 p-2 rounded-lg shadow-lg">
                        <Wrench className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div className="ml-3">
                      <span className="text-xl font-bold text-gray-900">Autoservis</span>
                      <span className="text-xl font-bold text-accent ml-1">Vaško</span>
                    </div>
                  </div>
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={handleLinkClick}
                      className="text-lg text-gray-700 hover:text-accent transition-colors font-medium py-2 border-b border-gray-100 last:border-b-0"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
