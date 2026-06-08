import React from 'react';
import { Mail, Linkedin, Github, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="py-16 border-t border-border bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">Get In Touch</h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          I'm actively looking for data analyst opportunities. Whether you have a question or just want to say hi, my inbox is always open.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <a
            href="mailto:aditikamal3110@gmail.com"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted hover:bg-secondary/10 hover:text-secondary border border-border transition-all duration-200 text-sm font-medium"
            data-testid="link-email"
          >
            <Mail size={16} />
            aditikamal3110@gmail.com
          </a>
          <a
            href="https://linkedin.com/in/aditi-kamal-ak"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted hover:bg-secondary/10 hover:text-secondary border border-border transition-all duration-200 text-sm font-medium"
            data-testid="link-linkedin"
          >
            <Linkedin size={16} />
            linkedin.com/in/aditi-kamal-ak
          </a>
          <a
            href="https://github.com/aditiisinghh31"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted hover:bg-secondary/10 hover:text-secondary border border-border transition-all duration-200 text-sm font-medium"
            data-testid="link-github"
          >
            <Github size={16} />
            github.com/aditiisinghh31
          </a>
          <span className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted border border-border text-sm font-medium text-muted-foreground">
            <MapPin size={16} />
            Lucknow, Uttar Pradesh
          </span>
        </div>

        <p className="text-sm text-muted-foreground font-mono">
          Designed & built by Aditi Kamal · 2025
        </p>
      </div>
    </footer>
  );
}
