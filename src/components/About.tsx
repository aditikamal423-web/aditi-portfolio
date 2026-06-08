import React from 'react';
import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="about" className="py-24 container mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-bold text-foreground">About Me</h2>
          <div className="h-px bg-border flex-1 max-w-xs"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              I am a driven B.Tech Computer Science student with a keen interest in <span className="text-secondary font-medium">Data Analysis</span> and <span className="text-secondary font-medium">Data Science</span>. My journey into tech started with a simple curiosity about how things work, and evolved into a passion for extracting meaningful insights from raw data.
            </p>
            <p>
              Currently studying at SRMC, Lucknow, I've dedicated my academic career to mastering the tools that power modern data-driven decisions: Python, SQL, and powerful visualization platforms like Power BI and Tableau.
            </p>
            <p>
              Whether I'm analyzing sales datasets or building machine learning models, my goal is always to deliver structured, precise, and actionable results. I don't just write code—I solve problems and tell stories with data.
            </p>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-muted border border-border relative z-10">
              <div className="w-full h-full bg-gradient-to-tr from-primary/10 to-secondary/10 flex items-center justify-center text-4xl font-mono text-muted-foreground/30">
                [ Data Explorer ]
              </div>
            </div>
            <div className="absolute inset-0 border-2 border-secondary rounded-2xl translate-x-4 translate-y-4 -z-10"></div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
