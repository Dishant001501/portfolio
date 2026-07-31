import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundCanvas from './components/BackgroundCanvas';
import { portfolioConfig } from './portfolioConfig';

function App() {
  return (
    <div className="relative min-h-screen text-slate-100 overflow-x-hidden selection:bg-white/30 selection:text-white bg-transparent">
      {/* Background image sequence scrubbing fixed underneath everything */}
      <BackgroundCanvas />

      {/* Dynamic Navbar */}
      <Navbar logoName={portfolioConfig.profile.name} />

      <main className="relative z-10">
        {/* Sections */}
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

export default App;
