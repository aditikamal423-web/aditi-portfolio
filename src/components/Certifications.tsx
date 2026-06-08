import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const certifications = [
  { title: "Data Analysis with Python", issuer: "IBM" },
  { title: "Introduction to Microsoft Excel", issuer: "Coursera" },
  { title: "Development & Advanced Engineering Job Simulation", issuer: "Accenture (Forage)" },
  { title: "Mobile Application Developers Program", issuer: "L&T EduTech" },
  { title: "Advanced Software Engineering Job Simulation", issuer: "Walmart Global Tech (Forage)" },
  { title: "Python for Beginners: Mastering the Essentials", issuer: "Scaler" },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 container mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-bold text-foreground">Certifications</h2>
          <div className="h-px bg-border flex-1 max-w-xs"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="flex items-start gap-4 p-5 bg-card border border-border rounded-2xl hover:border-secondary/40 hover:shadow-md transition-all duration-300"
              data-testid={`cert-card-${index}`}
            >
              <div className="mt-0.5 shrink-0 text-secondary">
                <Award size={20} strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-semibold text-foreground leading-snug">{cert.title}</p>
                <p className="text-sm text-muted-foreground mt-1 font-mono">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
