import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { portfolioConfig } from '../portfolioConfig';

export default function Hero() {
  const { name, bio } = portfolioConfig.profile;

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-start overflow-hidden px-4 sm:px-8 lg:px-16 bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full flex items-center justify-start relative z-20 pt-20 sm:pt-0">
        <div className="max-w-md sm:max-w-lg lg:max-w-xl space-y-6">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/20 bg-black/60 backdrop-blur-xl text-white text-[10px] sm:text-[11px] tracking-[0.2em] font-mono shadow-xl uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            Interactive Portfolio
          </motion.div>

          {/* Main Hero Name Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tighter text-white uppercase drop-shadow-[0_10px_25px_rgba(0,0,0,0.85)] leading-[0.95]"
          >
            {name}
          </motion.h1>

          {/* Bio Description Glass Card */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xs sm:text-sm text-zinc-200 font-sans leading-relaxed font-normal bg-black/60 backdrop-blur-2xl p-5 sm:p-6 rounded-3xl border border-white/15 shadow-2xl"
          >
            {bio}
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap gap-3 sm:gap-4 pt-1"
          >
            <button
              onClick={() => handleScrollTo('projects')}
              className="flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-2xl bg-white text-black text-xs sm:text-sm font-black hover:bg-zinc-200 hover:scale-105 transition-all duration-300 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.25)] cursor-pointer"
            >
              Explore Works <ArrowRight size={15} />
            </button>
            <button
              onClick={() => handleScrollTo('contact')}
              className="flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-2xl border border-white/30 bg-black/60 backdrop-blur-xl text-white text-xs sm:text-sm font-bold hover:bg-white/20 hover:border-white transition-all duration-300 active:scale-95 shadow-xl cursor-pointer"
            >
              Get In Touch
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Hint */}
      <div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer opacity-90 hover:opacity-100 transition-opacity z-20"
        onClick={() => handleScrollTo('about')}
      >
        <span className="text-[10px] tracking-[0.25em] uppercase text-zinc-300 font-mono mb-2 font-bold drop-shadow-md">
          Scroll to Scrub
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-white drop-shadow-md"
        >
          <ChevronDown size={18} />
        </motion.div>
      </div>
    </section>
  );
}



