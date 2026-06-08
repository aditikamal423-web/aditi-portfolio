import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const education = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    institution: "Shri Ramswaroop Memorial College of Engineering & Management (AKTU)",
    location: "Lucknow",
    period: "Oct 2023 – Present",
    note: "Specialization in Data Analytics",
  },
  {
    degree: "Class 12th (CBSE)",
    institution: "Rani Laxmi Bai Memorial Senior Secondary School",
    location: "Lucknow",
    period: "Apr 2022 – Apr 2023",
    note: null,
  },
  {
    degree: "Class 10th (CBSE)",
    institution: "Rani Laxmi Bai Memorial Senior Secondary School",
    location: "Lucknow",
    period: "Apr 2020 – Apr 2021",
    note: null,
  },
];

export function Education() {
  return (
    <section id="education" className="py-24 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold text-foreground">Education</h2>
            <div className="h-px bg-border flex-1 max-w-xs"></div>
          </div>

          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex gap-5 p-6 bg-card border border-border rounded-2xl hover:border-secondary/40 transition-all duration-300"
                data-testid={`education-card-${index}`}
              >
                <div className="shrink-0 mt-0.5 text-secondary">
                  <GraduationCap size={22} strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{edu.degree}</h3>
                      <p className="text-muted-foreground mt-0.5">{edu.institution}</p>
                      {edu.note && (
                        <p className="text-sm text-secondary font-mono mt-1">{edu.note}</p>
                      )}
                    </div>
                    <span className="text-sm font-mono text-muted-foreground whitespace-nowrap sm:ml-4 mt-1 sm:mt-0">
                      {edu.period}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
