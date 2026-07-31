import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { portfolioConfig } from '../portfolioConfig';

export default function Footer() {
  const { name } = portfolioConfig.profile;
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative border-t border-white/10 py-12 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10 font-sans">
        
        {/* Left Side: Copyright */}
        <div className="text-center md:text-left space-y-1">
          <p className="text-sm text-zinc-300 font-medium">
            &copy; {new Date().getFullYear()} {name}. All Rights Reserved.
          </p>
          <p className="text-xs text-zinc-400 font-normal">
            Designed & Developed by <span className="text-white font-bold tracking-wider">{name}</span>
          </p>
        </div>

        {/* Right Side: Back to Top Button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-3.5 rounded-full bg-white text-black hover:bg-zinc-200 transition-all duration-300 shadow-xl active:scale-95 animate-fade-in"
          >
            <ArrowUp size={20} />
          </button>
        )}

      </div>
    </footer>
  );
}

