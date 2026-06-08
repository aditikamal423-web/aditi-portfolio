import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Education } from './components/Education';
import { Footer } from './components/Footer';

export default function Portfolio() {
  return (
    <div className="min-h-[100dvh] flex flex-col w-full relative">
      <Navbar />
      <main className="flex-1 w-full pt-20">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
      </main>
      <Footer />
    </div>
  );
}
