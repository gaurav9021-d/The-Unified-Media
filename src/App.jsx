import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Team from './components/Team';
import DomainProjects from './components/DomainProjects';
import Pricing from './components/Pricing';
import { useScrollReveal } from './hooks/useScrollReveal';

function App() {
  useScrollReveal(); // Initialize scroll observer
  
  const [activeDomain, setActiveDomain] = useState(null);

  if (activeDomain) {
    return (
      <div className="min-h-screen font-sans bg-background text-text overflow-x-hidden">
        <Navbar />
        <main>
          <DomainProjects domain={activeDomain} onBack={() => setActiveDomain(null)} />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen font-sans bg-background text-text overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Team />
        <Stats />
        <Services onSelectDomain={setActiveDomain} />
        <Portfolio />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App;
