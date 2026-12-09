'use client';

import { FileDown, Github, Linkedin } from 'lucide-react';

const LINKS = [
  { label: 'GitHub', href: 'https://github.com/Roniel543', icon: Github, external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ronielfsc', icon: Linkedin, external: true },
  { label: 'CV', href: '/Roniel_Chambilla_CV_ES_2026.pdf', icon: FileDown, external: false },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} Roniel Fernando Chambilla Del Carpio</p>
          <div className="flex items-center gap-4">
            {LINKS.map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                {...(external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : { download: true })}
                className="inline-flex items-center gap-1.5 font-medium hover:text-primary transition-colors"
              >
                <Icon className="w-4 h-4" />
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
