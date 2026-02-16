
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);

    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else {
      // If element not found, we might be on a different page
      navigate(`/#${sectionId}`);
      // Wait for navigation and then try scrolling
      setTimeout(() => {
        const newElement = document.getElementById(sectionId);
        if (newElement) {
          const headerOffset = 80;
          const elementPosition = newElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }, 100);
    }
  };


  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 px-6 md:px-20 ${scrolled ? 'header-blur py-4' : 'bg-transparent border-b border-transparent py-6'
      }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="size-8 text-primary group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-4xl">rocket_launch</span>
          </div>
          <h2 className="text-white text-xl font-bold font-display tracking-tight">SwiftWeb Studio</h2>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
          <button onClick={() => scrollToSection('services')} className="text-sm font-medium hover:text-primary transition-colors">Services</button>
          <button onClick={() => scrollToSection('portfolio')} className="text-sm font-medium hover:text-primary transition-colors">Portfolio</button>
          <button onClick={() => scrollToSection('pricing')} className="text-sm font-medium hover:text-primary transition-colors">Pricing</button>
          <button onClick={() => scrollToSection('about')} className="text-sm font-medium hover:text-primary transition-colors">About</button>
          <button className="bg-primary text-background-dark text-sm font-bold px-5 py-2.5 rounded-lg hover:brightness-110 transition-all">
            Get a Free Quote
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-3xl text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="material-symbols-outlined">{isMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-background-dark border-b border-white/10 p-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          <Link to="/" className="text-lg font-medium border-b border-white/5 pb-2" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <button onClick={() => scrollToSection('services')} className="text-left text-lg font-medium border-b border-white/5 pb-2">Services</button>
          <button onClick={() => scrollToSection('portfolio')} className="text-left text-lg font-medium border-b border-white/5 pb-2">Portfolio</button>
          <button onClick={() => scrollToSection('pricing')} className="text-left text-lg font-medium border-b border-white/5 pb-2">Pricing</button>
          <button onClick={() => scrollToSection('about')} className="text-left text-lg font-medium border-b border-white/5 pb-2">About</button>
          <button className="bg-primary text-background-dark font-bold py-3 rounded-lg w-full">
            Get a Free Quote
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
