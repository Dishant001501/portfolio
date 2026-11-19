import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ logoName }) {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = React.useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Hide/show based on scroll direction
      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setHidden(true);   // scrolling down → hide
      } else {
        setHidden(false);  // scrolling up → show
      }
      lastScrollY.current = currentScrollY;

      if (currentScrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const scrollPosition = currentScrollY + 100;
      for (const link of navLinks) {
        const section = document.getElementById(link.id);
        if (section) {
          const offsetTop = section.offsetTop;
          const offsetHeight = section.offsetHeight;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setHidden(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-transparent ${
        scrolled ? 'py-4' : 'py-6'
      } ${hidden ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="text-xl font-black tracking-widest text-black font-display uppercase cursor-pointer"
        >
          {logoName || "PORTFOLIO"}
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 items-center font-sans">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`text-xs uppercase tracking-widest transition-colors duration-300 relative py-1 hover:text-black ${
                activeSection === link.id
                  ? 'text-black font-black'
                  : 'text-black/80 font-bold hover:text-black'
              }`}
            >
              {link.label}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-black rounded-full shadow-sm" />
              )}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-5 py-2.5 rounded-full bg-black text-white font-extrabold hover:bg-zinc-800 transition-all duration-300 shadow-md active:scale-95"
          >
            Hire Me <ArrowUpRight size={13} />
          </a>
        </div>

        {/* Hamburger Toggle */}
        <button
          className="md:hidden text-black hover:text-zinc-700 focus:outline-none transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/80 backdrop-blur-md py-6 px-6 flex flex-col space-y-4 border-t border-black/10 animate-fade-in shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`text-sm uppercase tracking-widest py-2 ${
                activeSection === link.id
                  ? 'text-black font-black'
                  : 'text-black/80 font-bold'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="w-full text-center py-3 rounded-xl bg-black text-white font-extrabold hover:bg-zinc-800 transition-all duration-300"
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}


