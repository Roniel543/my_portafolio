'use client';

import Image from 'next/image';

const NAME = 'Roniel Fernando Chambilla Del Carpio';

const STATS = [
  { value: '6+', label: 'Sistemas en Producción' },
  { value: '1.er', label: 'Puesto (3 Años)' },
];

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-balance">
            Sobre <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">mí</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-full max-w-sm aspect-square rounded-2xl border border-border/50 shadow-xl overflow-hidden bg-card p-[2px] bg-gradient-to-br from-orange-500 to-red-700">
              <Image
                src="/photo.png"
                alt={NAME}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 384px"
              />
            </div>
            <p className="mt-4 text-sm font-medium text-muted-foreground">{NAME}</p>
          </div>

          <div className="flex flex-col justify-center space-y-6">
            <p className="text-lg text-foreground leading-relaxed text-pretty">
              Soy <strong>desarrollador de software full stack</strong>, titulado con <strong>Excelencia Académica</strong>: 1.er puesto durante los 3 años de carrera en el IEST La Recoleta, Arequipa.
            </p>

            <p className="text-lg text-foreground leading-relaxed text-pretty">
              Diseño, despliego y mantengo sistemas en producción: gestión académica institucional, plataformas educativas en la nube y sitios comerciales con pasarelas de pago.
            </p>

            <p className="text-lg text-foreground leading-relaxed text-pretty">
              Formación práctica en <strong>Linux</strong>, <strong>Docker</strong> y <strong>seguridad de aplicaciones (AppSec)</strong>: JWT, protección CSRF/SSRF, análisis de tráfico y mitigación OWASP, integrada desde el diseño.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-6">
              {STATS.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-border bg-card/50 p-4 text-center shadow-sm hover:shadow-md hover:border-primary/30 transition-all">
                  <p className="text-2xl sm:text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
