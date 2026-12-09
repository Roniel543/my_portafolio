'use client';

import { Button } from '@/components/ui/button';
import { Building2, Cloud, ExternalLink, Github, Heart, Plane, Radar, Store, Wallet } from 'lucide-react';
import Image from 'next/image';

type ProjectIcon = 'Building2' | 'Heart' | 'Cloud' | 'Store' | 'Radar' | 'Plane' | 'Wallet';

const iconMap: Record<ProjectIcon, React.ComponentType<{ className?: string }>> = {
  Building2,
  Heart,
  Cloud,
  Store,
  Radar,
  Plane,
  Wallet,
};

type ProjectLink = {
  href: string;
  label: string;
  kind: 'live' | 'code';
};

type ProjectBase = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  logoSrc?: string;
  icon?: ProjectIcon;
  links: ProjectLink[];
};

type ProductionProject = ProjectBase & {
  type: 'production';
  status: string;
};

type AcademicProject = ProjectBase & {
  type: 'academic';
};

type Project = ProductionProject | AcademicProject;

const GITHUB_PROFILE = 'https://github.com/Roniel543';

export function Projects() {
  const productionProjects: ProductionProject[] = [
    {
      id: 1,
      type: 'production',
      title: 'Ecosistema Web — IEST La Recoleta (2026)',
      status: 'En producción · Ecosistema Institucional',
      description:
        'Desarrollo e implementación del Sistema de Gestión Académica (SGA) para docentes, estudiantes y administración, plataforma oficial del evento JAT 2026 y mantenimiento del portal institucional (.edu.pe).',
      tags: ['Laravel', 'PHP', 'Blade', 'MySQL', 'JavaScript', 'Git'],
      image: 'bg-gradient-to-br from-primary/20 via-transparent to-secondary/10',
      icon: 'Building2',
      links: [
        { href: 'https://sga.iestlarecoleta.edu.pe', label: 'Ver SGA', kind: 'live' },
        { href: 'https://www.iestlarecoleta.edu.pe', label: 'Portal Oficial', kind: 'live' },
      ],
    },
    {
      id: 2,
      type: 'production',
      title: 'Flor Cueva — Wedding Planner & Event Producer (2024 – 2026)',
      status: 'En producción · Plataforma Editorial & CMS',
      description:
        'Sitio web corporativo y editorial desarrollado a medida con portafolio dinámico de eventos, gestión de testimonios, agenda de reuniones y panel administrativo personalizado.',
      tags: ['PHP', 'MySQL', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
      image: 'bg-gradient-to-br from-primary/15 via-transparent to-transparent',
      icon: 'Heart',
      links: [{ href: 'https://www.florcueva.com', label: 'Visitar sitio', kind: 'live' }],
    },
    {
      id: 3,
      type: 'production',
      title: 'FagSol — Escuela Virtual Cloud (2025 – 2026)',
      status: 'Arquitectura Cloud · Azure',
      description:
        'Plataforma e-learning completa desplegada en Azure bajo Clean Architecture. Incluye roles (estudiante, instructor, admin), autenticación JWT, pasarela de pagos reales con Mercado Pago y webhooks, certificados PDF automáticos y colas asíncronas con Redis y Celery.',
      tags: ['Python', 'Django 5', 'Next.js 14', 'PostgreSQL', 'Docker', 'Redis', 'Celery', 'Mercado Pago', 'Azure'],
      image: 'bg-gradient-to-br from-primary/20 via-transparent to-secondary/10',
      logoSrc: '/logo_fagsol.svg',
      icon: 'Cloud',
      links: [{ href: GITHUB_PROFILE, label: 'Ver código / Arquitectura', kind: 'code' }],
    },
    {
      id: 4,
      type: 'production',
      title: 'Fabriconstruc — E-Commerce Industrial (2024 – 2026)',
      status: 'En producción · E-Commerce Industrial',
      description:
        'Plataforma corporativa y catálogo dinámico para empresa industrial peruana, con panel de administración a medida (categorías, productos, cotizaciones y pedidos), control de sesiones, protección CSRF e integración con Mercado Pago.',
      tags: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap 5', 'HTML5', 'CSS3', 'Mercado Pago'],
      image: 'bg-gradient-to-br from-primary/10 via-transparent to-secondary/10',
      logoSrc: '/logo_fabriconstruc.svg',
      icon: 'Store',
      links: [{ href: 'https://www.fabriconstruc.com', label: 'Visitar sitio', kind: 'live' }],
    },
    {
      id: 5,
      type: 'production',
      title: 'ScanGrid — Consola Web DevSecOps (2026)',
      status: 'En producción · AppSec & Networking',
      description:
        'Consola web para automatizar reconocimientos de red y escaneos de puertos con Nmap desde el navegador, evaluando niveles de riesgo con validación estricta de entradas y controles de mitigación SSRF.',
      tags: ['Next.js', 'Python', 'Nmap', 'Docker', 'Vercel', 'Render'],
      image: 'bg-gradient-to-br from-secondary/20 via-transparent to-primary/10',
      icon: 'Radar',
      links: [{ href: 'https://scangrid-drab.vercel.app', label: 'Abrir consola', kind: 'live' }],
    },
    {
      id: 6,
      type: 'production',
      title: 'EduTravel del Perú',
      status: 'Desarrollo Web Comercial',
      description:
        'Plataforma web para operador turístico con paquetes nacionales, internacionales y estudiantiles, cotización rápida, integración WhatsApp y panel administrativo.',
      tags: ['PHP', 'MySQL', 'Tailwind CSS', 'JavaScript'],
      image: 'bg-gradient-to-br from-primary/15 via-transparent to-transparent',
      logoSrc: '/Logo_edutravel.png',
      icon: 'Plane',
      links: [{ href: GITHUB_PROFILE, label: 'Ver código', kind: 'code' }],
    },
  ];

  const academicProjects: AcademicProject[] = [
    {
      id: 101,
      type: 'academic',
      title: 'Sphere of Crypto',
      description:
        'Plataforma de LMS con pasarela de pagos integrada con blockchain y criptomonedas. Smart contracts, flujo de pagos con crypto. Proyecto académico en equipo, desarrollo local; código disponible en GitHub.',
      tags: ['Blockchain', 'Smart Contracts', 'Criptomonedas', 'React', 'TypeScript'],
      image: 'bg-gradient-to-br from-secondary/20 via-transparent to-primary/10',
      icon: 'Wallet',
      links: [{ href: 'https://github.com/Roniel543/sphere-of-crypto', label: 'Ver código', kind: 'code' }],
    },
    {
      id: 102,
      type: 'academic',
      title: 'Viajes y Viajes',
      description:
        'Plataforma para reservar viajes con pasarela de pago, envío de PDF al usuario y CRUD de reservas/usuarios. Proyecto académico, desarrollo local; código en GitHub.',
      tags: ['React', 'Node.js', 'Payments', 'PDF', 'CRUD'],
      image: 'bg-gradient-to-br from-primary/15 via-transparent to-transparent',
      icon: 'Plane',
      links: [{ href: 'https://github.com/Roniel543/Viajes1', label: 'Ver código', kind: 'code' }],
    },
  ];

  const renderProjectCard = (project: Project) => {
    const cardContent = (
      <>
        <div className={`${project.image} flex items-center justify-center border-b border-border relative overflow-hidden h-48`}>
          <div className="absolute inset-0 opacity-0 hover:opacity-100 bg-primary/5 transition-opacity z-10" />
          {project.logoSrc ? (
            <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-6">
              <Image
                src={project.logoSrc}
                alt={project.title}
                width={200}
                height={80}
                className="object-contain w-auto max-h-24"
              />
              <span className="absolute top-2 right-2 rounded bg-background/80 px-1.5 py-0.5 text-xs font-bold text-primary border border-primary/30">
                {String(project.id).padStart(2, '0')}
              </span>
            </div>
          ) : project.icon ? (
            <>
              {(() => {
                const IconComponent = iconMap[project.icon!];
                return IconComponent ? (
                  <IconComponent className="w-16 h-16 sm:w-20 sm:h-20 text-primary/30 group-hover:text-primary/50 transition-colors" />
                ) : null;
              })()}
              <span className="absolute bottom-2 right-2 text-2xl font-black text-primary/20 group-hover:text-primary/40 transition-colors">
                {String(project.id).padStart(2, '0')}
              </span>
            </>
          ) : (
            <span className="text-5xl font-black text-primary/20 group-hover:text-primary/40 transition-colors">
              {String(project.id).padStart(2, '0')}
            </span>
          )}
        </div>

        <div className="flex-1 flex flex-col p-6">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {project.type === 'production' && (
              <span className="rounded-full bg-primary/15 text-primary px-2 py-0.5 text-xs font-semibold">
                {project.status}
              </span>
            )}
            {project.type === 'academic' && (
              <span className="rounded-full border border-muted-foreground/50 bg-muted/30 px-2 py-0.5 text-xs font-medium text-muted-foreground">
                Proyecto académico
              </span>
            )}
          </div>
          <h3 className="text-xl font-bold leading-tight mb-2">{project.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-lg border border-border px-3 py-1 text-xs font-medium text-foreground">
                {tag}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[140px]"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className={
                    link.kind === 'live'
                      ? 'w-full rounded-lg border-primary hover:bg-primary hover:text-primary-foreground font-semibold'
                      : 'w-full rounded-lg border-border hover:border-primary hover:bg-primary/10'
                  }
                >
                  {link.kind === 'live' ? (
                    <ExternalLink className="w-4 h-4 mr-2" />
                  ) : (
                    <Github className="w-4 h-4 mr-2" />
                  )}
                  {link.label}
                </Button>
              </a>
            ))}
          </div>
        </div>
      </>
    );

    return (
      <div
        key={project.id}
        className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
      >
        {cardContent}
      </div>
    );
  };

  return (
    <section id="projects" className="w-full bg-background text-foreground border-b border-border py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-4">
            Proyectos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Sistemas en producción: gestión institucional, plataformas educativas, comercio y consolas de AppSec. El código académico sigue en GitHub.
          </p>
        </div>

        <div className="mb-16">
          <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
            <span className="rounded-full bg-primary/20 text-primary px-2 py-0.5 text-sm">En producción</span>
          </h3>
          <p className="text-sm text-muted-foreground mb-6">Sistemas desplegados o con arquitectura publicada.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {productionProjects.map((project) => renderProjectCard(project))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
            <span className="rounded-full border border-muted-foreground/50 bg-muted/20 text-muted-foreground px-2 py-0.5 text-sm">
              Proyectos académicos
            </span>
          </h3>
          <p className="text-sm text-muted-foreground mb-6">
            Desarrollo local, en equipo. Código disponible en GitHub.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {academicProjects.map((project) => renderProjectCard(project))}
          </div>
        </div>
      </div>
    </section>
  );
}
