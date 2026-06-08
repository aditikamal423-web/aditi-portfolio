import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="min-h-[80vh] flex flex-col justify-center container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary/10 via-background to-background"></div>
      
      <div className="max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-secondary font-mono font-medium mb-4 tracking-tight">Hi, my name is</h2>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-foreground tracking-tight leading-tight mb-4">
            Aditi Kamal.
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-muted-foreground leading-tight mb-6">
            I turn messy data into clear stories.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
            I'm an aspiring Data Analyst and B.Tech CSE student from Lucknow. 
            I specialize in Python, SQL, and data visualization, building structured, 
            precise solutions that make sense of complex information.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap gap-4 items-center"
        >
          <a 
            href="#projects" 
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            View My Work
          </a>
          
          <div className="flex items-center gap-4 ml-4">
            <a href="mailto:aditikamal3110@gmail.com" className="p-2 text-muted-foreground hover:text-secondary transition-colors" aria-label="Email">
              <Mail size={24} />
            </a>
            <a href="https://linkedin.com/in/aditi-kamal-ak" target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-secondary transition-colors" aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
            <a href="https://github.com/aditiisinghh31" target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-secondary transition-colors" aria-label="GitHub">
              <Github size={24} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
