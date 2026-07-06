import { FileBarChart, FileSpreadsheet, Star } from "lucide-react";

import { ImagePlaceholder } from "@/components/image-placeholder";
import { Reveal } from "@/components/reveal";
import { Section, SectionHeading } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { INFORME_PRINCIPAL, OTROS_INFORMES } from "@/lib/site-data";

export function Informes() {
  return (
    <Section id="informes">
      <SectionHeading
        numero="05 · Salida de información"
        titulo="10 informes"
        descripcion="La base no solo guarda datos: los devuelve listos para leer e imprimir. El informe estrella consolida toda la actividad de un usuario."
      />

      {/* Informe principal con sus dos subinformes */}
      <Reveal>
        <Card className="border-primary/25 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex flex-wrap items-center gap-2 text-lg">
              <Star className="size-5 text-primary" />
              {INFORME_PRINCIPAL.titulo}
              <Badge className="ml-1">Informe principal</Badge>
            </CardTitle>
            <CardDescription className="text-base">
              <span className="font-mono text-sky-400">
                {INFORME_PRINCIPAL.nombre}
              </span>{" "}
              — {INFORME_PRINCIPAL.descripcion}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              {INFORME_PRINCIPAL.subinformes.map((sub) => (
                <Card key={sub.nombre} size="sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-sm">
                      <FileSpreadsheet className="size-4 text-sky-400" />
                      {sub.nombre}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground">
                    {sub.descripcion}
                  </CardContent>
                </Card>
              ))}
              <div className="flex flex-wrap gap-2">
                {INFORME_PRINCIPAL.tecnicas.map((tecnica) => (
                  <Badge key={tecnica} variant="secondary">
                    {tecnica}
                  </Badge>
                ))}
              </div>
            </div>

            {/* La vista preliminar aparece al guardar la captura en
                public/capturas/inf-reporte-usuario.png */}
            <ImagePlaceholder
              label="Captura: vista preliminar de inf_ReporteUsuario con sus dos subinformes"
              src="/capturas/inf-reporte-usuario.png"
              className="aspect-[3/4] lg:aspect-auto lg:h-full lg:min-h-96"
            />
          </CardContent>
        </Card>
      </Reveal>

      {/* Resto de los informes */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {OTROS_INFORMES.map((informe, i) => (
          <Reveal key={informe.nombre} delay={(i % 4) * 0.06}>
            <Card size="sm" className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-mono text-xs">
                  <FileBarChart className="size-4 shrink-0 text-primary" />
                  {informe.nombre}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                {informe.descripcion}
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6">
        <p className="text-sm text-muted-foreground">
          En total: 1 informe maestro + 2 subinformes + 7 informes temáticos ={" "}
          <span className="font-semibold text-primary">10 informes</span>, con
          agrupación, totales, formato condicional y parámetros.
        </p>
      </Reveal>
    </Section>
  );
}
