import type { ReactNode } from "react";

import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  className?: string;
  children: ReactNode;
};

/** Sección tipo diapositiva: ocupa al menos el alto de la pantalla y centra su contenido. */
export function Section({ id, className, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative flex min-h-screen flex-col justify-center py-24",
        className
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}

type SectionHeadingProps = {
  numero: string;
  titulo: string;
  descripcion?: string;
};

/** Encabezado estándar de sección: número de slide, título grande y bajada. */
export function SectionHeading({ numero, titulo, descripcion }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12">
      <p className="mb-3 font-mono text-sm font-medium tracking-widest text-primary uppercase">
        {numero}
      </p>
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
        {titulo}
      </h2>
      {descripcion ? (
        <p className="mt-4 max-w-3xl text-base text-muted-foreground sm:text-lg">
          {descripcion}
        </p>
      ) : null}
    </Reveal>
  );
}
