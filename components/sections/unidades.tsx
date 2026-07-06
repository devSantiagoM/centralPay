import { CalendarDays } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Section, SectionHeading } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UNIDADES } from "@/lib/site-data";

export function Unidades() {
  return (
    <Section id="unidades">
      <SectionHeading
        numero="03 · Recorrido de la materia"
        titulo="Las 10 unidades aplicadas"
        descripcion="Cada unidad del programa se tradujo en una parte concreta de CentralPay, desde el modelo relacional hasta la exposición final."
      />

      <ol className="relative ml-3 space-y-6 border-l border-border pl-8 sm:ml-6">
        {UNIDADES.map((unidad, i) => (
          <li key={unidad.numero} className="relative">
            {/* Punto de la línea de tiempo */}
            <span
              aria-hidden
              className="absolute top-6 -left-[calc(2rem+5px)] size-2.5 rounded-full bg-primary ring-4 ring-primary/20 sm:-left-[calc(2rem+5px)]"
            />
            <Reveal delay={Math.min(i * 0.04, 0.25)}>
              <Card size="sm">
                <CardHeader>
                  <CardTitle className="flex flex-wrap items-center gap-2">
                    <Badge className="font-mono">U{unidad.numero}</Badge>
                    {unidad.tema}
                    <span className="ml-auto inline-flex items-center gap-1 text-xs font-normal text-muted-foreground">
                      <CalendarDays className="size-3.5" />
                      {unidad.fecha}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  {unidad.aplicacion}
                </CardContent>
              </Card>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
