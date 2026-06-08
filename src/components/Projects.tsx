import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2 } from 'lucide-react';

const projects = [
  {
    title: "Student Task Manager System",
    description: "A comprehensive application to help students organize tasks, manage deadlines, and track academic progress effectively.",
    tech: ["Python", "HTML", "CSS", "JavaScript", "SQL", "GitHub"],
    link: "#"
  },
  {
    title: "Sales Data Analysis Dashboard",
    description: "Interactive dashboard providing deep insights into sales metrics, trends, and performance indicators for data-driven decision making.",
    tech: ["Power BI", "Excel", "SQL"],
    link: "#"
  },
  {
    title: "AI-Driven Smart Study Preparation Platform",
    description: "An intelligent platform leveraging machine learning to generate personalized study plans and NLP to extract key concepts from study materials.",
    tech: ["AI/ML", "NLP", "Flask", "React.js", "MongoDB", "Power BI"],
    link: "#"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold text-foreground">Featured Projects</h2>
            <div className="h-px bg-border flex-1 max-w-xs"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex flex-col justify-between p-6 h-full bg-card border border-border rounded-2xl hover:-translate-y-2 hover:shadow-xl hover:shadow-secondary/5 transition-all duration-300"
              >
                <div>
                  <div className="flex justify-between items-start mb-6 text-secondary">
                    <FolderGit2 size={32} strokeWidth={1.5} />
                    <a href={project.link} className="hover:text-primary transition-colors p-1" aria-label="View Project">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-secondary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                <ul className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map(tech => (
                    <li key={tech} className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                      {tech}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
