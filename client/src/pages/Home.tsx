import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <div id="about">
        <About />
      </div>
      <div id="projects">
        <Projects />
      </div>
      <div id="skills">
        <Skills />
      </div>
      <div id="contact">
        <Contact />
      </div>
      
      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 px-4">
        <div className="container max-w-6xl">
          <div className="flex flex-col md:flex-row justify-center items-center text-gray-400 text-sm">
            <p>© 2026 Guruprasad B. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
