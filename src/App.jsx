import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import CyberSparkles from './components/CyberSparkles';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PortfolioChatbot from './components/PortfolioChatbot';

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-charcoal-950 text-cream-50">
        {/* Ambient Sparkle Field, Reactive Cursor Spotlight & Cyberpunk Textures */}
        <CyberSparkles />

        {/* Content Stack */}
        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar onOpenChat={() => setIsChatOpen(true)} />
          <main className="flex-1">
            <Hero onOpenChat={() => setIsChatOpen(true)} />
            <About />
            <Projects />
            <Credentials />
            <Contact />
          </main>
          <Footer />
        </div>

        <PortfolioChatbot isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
      </div>
    </MotionConfig>
  );
}
