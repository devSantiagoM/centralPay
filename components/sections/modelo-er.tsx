import {
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  FileText,
  PlugZap,
  Users,
  Wallet,
} from "lucide-react";

import { ImagePlaceholder } from "@/components/image-placeholder";
import { Reveal } from "@/components/reveal";
import { Section, SectionHeading } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ENTIDADES,
  ESQUEMA_RELACIONAL,
  NORMALIZACION,
  RELACIONES,
} from "@/lib/site-data";

const ICONOS_ENTIDAD = [Users, Building2, PlugZap, FileText, Wallet, CreditCard];

/** Resalta PK (esmeralda) y FK (celeste) dentro de una línea del esquema. */
function LineaEsquema({ linea }: { linea: string }) {
  const partes = linea.split(/(PK|FK->\w+)/g);
  return (
    <div>
      {partes.map((parte, i) => {
        if (parte === "PK") {
          return (
            <span key={i} className="font-semibold text-primary">
              {parte}
            </span>
          );
        }
        if (parte.startsWith("FK->")) {
          return (
            <span key={i} className="font-semibold text-sky-400">
              {parte}
            </span>
          );
        }
        return <span key={i}>{parte}</span>;
      })}
    </div>
  );
}

export function ModeloER() {
  return (
    <Section id="modelo-er">
      <SectionHeading
        numero="02 · Diseño de la base de datos"
        titulo="Modelo Entidad-Relación"
        descripcion="Seis entidades conectadas por relaciones 1:N con integridad referencial, normalizadas hasta la Tercera Forma Normal."
      />

      {/* Entidades */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ENTIDADES.map((entidad, i) => {
          const Icono = ICONOS_ENTIDAD[i];
          return (
            <Reveal key={entidad.nombre} delay={i * 0.05}>
              <Card size="sm" className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-mono">
                    <Icono className="size-4 text-primary" />
                    {entidad.nombre}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  {entidad.descripcion}
                </CardContent>
              </Card>
            </Reveal>
          );
        })}
      </div>

      {/* Diagrama de relaciones de Access: aparece al guardar la captura
          en public/capturas/diagrama-relaciones.png */}
      <Reveal className="mt-10">
        <ImagePlaceholder
          label="Captura: ventana Relaciones de Access con las 6 tablas y sus vínculos 1:N"
          src="/capturas/diagrama-relaciones.png"
        />
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Tabla de relaciones */}
        <Reveal>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-lg">Relaciones del modelo</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Relación</TableHead>
                    <TableHead className="w-16">Tipo</TableHead>
                    <TableHead>Regla de negocio</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {RELACIONES.map((rel) => (
                    <TableRow key={`${rel.origen}-${rel.destino}`}>
                      <TableCell className="font-mono text-xs">
                        <span className="inline-flex items-center gap-1">
                          {rel.origen}
                          <ArrowRight className="size-3 text-primary" />
                          {rel.destino}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-mono">
                          {rel.tipo}
                        </Badge>
                      </TableCell>
                      <TableCell className="whitespace-normal text-muted-foreground">
                        {rel.regla}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                <CheckCircle2 className="size-4 text-primary" />
                Las 5 relaciones se definieron con integridad referencial
                exigida y actualización en cascada.
              </p>
            </CardContent>
          </Card>
        </Reveal>

        {/* Esquema relacional */}
        <Reveal delay={0.1}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-lg">Esquema relacional</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="overflow-x-auto rounded-lg bg-background/60 p-4 font-mono text-xs leading-relaxed ring-1 ring-border">
                {ESQUEMA_RELACIONAL.map((linea, i) => (
                  <LineaEsquema key={i} linea={linea} />
                ))}
              </pre>
              <p className="mt-3 text-xs text-muted-foreground">
                <span className="font-semibold text-primary">PK</span> clave
                primaria · <span className="font-semibold text-sky-400">FK</span>{" "}
                clave foránea con la tabla referenciada
              </p>
            </CardContent>
          </Card>
        </Reveal>
      </div>

      {/* Normalización */}
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {NORMALIZACION.map((fn, i) => (
          <Reveal key={fn.forma} delay={i * 0.08}>
            <Card size="sm" className="h-full border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="size-5 text-primary" />
                  <span className="font-mono text-primary">{fn.forma}</span>
                  <span className="text-muted-foreground">·</span>
                  {fn.titulo}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                {fn.detalle}
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
