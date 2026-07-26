import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-background/95 backdrop-blur-md shadow-sm py-4' 
            : 'bg-transparent py-8'
        }`}
      >
        <div className="px-6 md:px-12 flex justify-between items-center max-w-7xl mx-auto w-full">
          <div className="text-xl md:text-2xl font-bold tracking-tight text-primary z-50 relative">
            The Unified Media
          </div>
          
          <nav className="hidden md:flex gap-10 text-sm font-medium">
            <a href="#" className="text-text/70 hover:text-primary transition-colors">Home</a>
            <a href="#services" className="text-text/70 hover:text-primary transition-colors">Comprehensive Services</a>
            <a href="#portfolio" className="text-text/70 hover:text-primary transition-colors">Portfolio</a>
            <a href="#pricing" className="text-text/70 hover:text-primary transition-colors">Pricing</a>
            <a href="#contact" className="text-text/70 hover:text-primary transition-colors">Contact</a>
          </nav>
          
          <div className="hidden md:block">
            <button className="bg-primary text-white px-7 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-all hover:shadow-lg shadow-primary/20">
              Start Project
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden z-50 relative p-2 text-primary focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="flex flex-col gap-1.5 w-6">
              <span className={`h-0.5 bg-primary rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`h-0.5 bg-primary rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`h-0.5 bg-primary rounded-full transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-background z-40 transition-transform duration-500 ease-in-out md:hidden flex flex-col justify-center items-center ${
          isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <nav className="flex flex-col gap-8 text-2xl font-bold text-center">
          <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="text-primary hover:text-primary/70 transition-colors">Home</a>
          <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-primary hover:text-primary/70 transition-colors">Comprehensive Services</a>
          <a href="#portfolio" onClick={() => setIsMobileMenuOpen(false)} className="text-primary hover:text-primary/70 transition-colors">Portfolio</a>
          <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)} className="text-primary hover:text-primary/70 transition-colors">Pricing</a>
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-primary hover:text-primary/70 transition-colors">Contact</a>
        </nav>
        <div className="mt-12">
          <button 
            className="bg-primary text-white px-8 py-3.5 rounded-full font-medium hover:bg-primary/90 transition-all"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Start Project
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
