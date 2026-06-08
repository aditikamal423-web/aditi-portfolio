import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileSpreadsheet, 
  Database, 
  BarChart2, 
  PieChart, 
  Code2,
  GitBranch,
  Github,
  Terminal,
  Server,
  Layers,
  BrainCircuit,
  Table2,
  Cpu,
  BookOpen,
  Monitor,
} from 'lucide-react';

const skills = [
  { name: 'Python', icon: Code2 },
  { name: 'SQL', icon: Database },
  { name: 'Pandas', icon: Table2 },
  { name: 'NumPy', icon: Cpu },
  { name: 'Power BI', icon: BarChart2 },
  { name: 'Tableau', icon: PieChart },
  { name: 'MySQL', icon: Database },
  { name: 'PostgreSQL', icon: Database },
  { name: 'MS Excel', icon: FileSpreadsheet },
  { name: 'Git', icon: GitBranch },
  { name: 'GitHub', icon: Github },
  { name: 'Jupyter', icon: BookOpen },
  { name: 'VS Code', icon: Monitor },
  { name: 'React.js', icon: Layers },
  { name: 'Flask', icon: Server },
  { name: 'MongoDB', icon: Database },
  { name: 'Matplotlib', icon: BrainCircuit },
  { name: 'NLP / AI/ML', icon: Terminal },
];

const softSkills = [
  "Analytical Thinking",
  "Problem-Solving",
  "Team Collaboration",
  "Communication",
  "Attention to Detail",
];

export function Skills() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.06 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-24 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold text-foreground">Technical Arsenal</h2>
            <div className="h-px bg-border flex-1 max-w-xs"></div>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-16"
          >
            {skills.map((skill) => {
              const IconComp = skill.icon;
              return (
                <motion.div 
                  key={skill.name}
                  variants={item}
                  data-testid={`skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  className="flex items-center gap-3 p-4 bg-card border border-border rounded-xl hover:border-secondary hover:shadow-sm transition-all group cursor-default"
                >
                  <IconComp className="shrink-0 text-muted-foreground group-hover:text-secondary transition-colors" size={20} />
                  <span className="font-medium text-foreground text-sm">{skill.name}</span>
                </motion.div>
              );
            })}
          </motion.div>

          <div className="mt-4">
            <h3 className="text-xl font-semibold mb-6 text-foreground">Soft Skills</h3>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill, index) => (
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  key={skill}
                  className="px-4 py-2 bg-primary/5 border border-primary/10 rounded-full text-sm font-medium text-primary"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
