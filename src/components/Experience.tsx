import React from 'react';
import { motion } from 'framer-motion';

export function Experience() {
  return (
    <section id="experience" className="py-24 container mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-bold text-foreground">Experience</h2>
          <div className="h-px bg-border flex-1 max-w-xs"></div>
        </div>

        <div className="relative pl-8 md:pl-0">
          {/* Vertical line timeline for mobile */}
          <div className="md:hidden absolute left-0 top-2 bottom-0 w-0.5 bg-border"></div>

          <div className="grid md:grid-cols-[1fr_3fr] gap-8 md:gap-12 relative">
            <div className="md:text-right pt-1">
              <h3 className="text-xl font-bold text-foreground">SRDT Pvt. Ltd.</h3>
              <p className="text-secondary font-mono text-sm mt-1">Summer 2025</p>
            </div>
            
            <div className="relative">
              {/* Timeline dot */}
              <div className="hidden md:block absolute -left-[2.5rem] top-2.5 w-3 h-3 rounded-full bg-secondary ring-4 ring-background"></div>
              <div className="md:hidden absolute -left-[2.35rem] top-2.5 w-3 h-3 rounded-full bg-secondary ring-4 ring-background"></div>
              
              <h4 className="text-xl font-semibold text-foreground mb-4">Python Full Stack Development Intern</h4>
              
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="text-secondary mt-1">▹</span>
                  <span>Developed and maintained responsive web applications using Python-based frameworks.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-secondary mt-1">▹</span>
                  <span>Collaborated with cross-functional teams to design database schemas and implement robust API endpoints.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-secondary mt-1">▹</span>
                  <span>Optimized application performance through efficient query writing and data processing techniques.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
