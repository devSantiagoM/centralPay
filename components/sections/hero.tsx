import { ChevronDown, Database, GraduationCap, Users } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { ANIO, AUTORES, CIFRAS, MATERIA } from "@/lib/site-data";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 text-center"
    >
      {/* Fondo decorativo: brillos radiales índigo/esmeralda + grilla sutil */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,oklch(0.55_0.18_285/0.35),transparent_70%),radial-gradient(ellipse_50%_40%_at_85%_100%,oklch(0.79_0.155_163/0.18),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,oklch(1_0_0/0.03)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
      />

      <Reveal>
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
          <Database className="size-4" />
          Proyecto final de bases de datos
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <h1 className="font-heading text-6xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
          Central
          <span className="bg-gradient-to-r from-primary to-sky-400 bg-clip-text text-transparent">
            Pay
          </span>
        </h1>
      </Reveal>

      <Reveal delay={0.2}>
        <p className="mt-6 max-w-2xl text-xl text-muted-foreground text-balance sm:text-2xl">
          Sistema de Gestión Centralizada de Facturas y Pagos
        </p>
      </Reveal>

      <Reveal delay={0.3}>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {CIFRAS.map(({ valor, etiqueta }) => (
            <Badge
              key={etiqueta}
              variant="secondary"
              className="h-7 px-3 text-sm"
            >
              {valor === "Access" ? etiqueta : `${valor} ${etiqueta}`}
            </Badge>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.4}>
        <div className="mt-10 space-y-2 text-sm text-muted-foreground sm:text-base">
          <p className="flex items-center justify-center gap-2">
            <Users className="size-4 shrink-0 text-primary" />
            {AUTORES.join(" · ")}
          </p>
          <p className="flex items-center justify-center gap-2">
            <GraduationCap className="size-4 shrink-0 text-primary" />
            {MATERIA} — Año lectivo {ANIO}
          </p>
        </div>
      </Reveal>

      <a
        href="#resumen"
        className="absolute bottom-8 flex flex-col items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-primary"
      >
        Deslizá para continuar
        <ChevronDown className="size-5 animate-bounce" />
      </a>
    </section>
  );
}
