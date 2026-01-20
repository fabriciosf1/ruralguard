import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import Features from './components/Features';
import Benefits from './components/Benefits';
import FormsSection from './components/FormsSection';
import TechnologySecurity from './components/TechnologySecurity';
import Footer from './components/Footer';

function App() {
  // Smooth scroll behavior for anchor links
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
          behavior: 'smooth'
        });
      });
    });
  }, []);

  return (
    <div className="min-h-screen bg-background text-white font-sans selection:bg-primary selection:text-white">
      <Navbar />

      <main>
        <Hero />
        <ProblemSolution />
        <Features />

        <div id="solution">
          {/* Solution is part of ProblemSolution, but anchor might be needed. 
              Actually ProblemSolution has id="problem". 
              Let's wrap Benefits in an ID if needed or just leave as is.
           */}
          <Benefits />
        </div>

        <FormsSection />
        <TechnologySecurity />
      </main>

      <Footer />
    </div>
  );
}

export default App;
