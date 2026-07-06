import { FileWarning, Lightbulb } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Section, SectionHeading } from "@/components/section";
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
  TableRow,
} from "@/components/ui/table";
import { RESUMEN_PROYECTO } from "@/lib/site-data";

export function ResumenEjecutivo() {
  return (
    <Section id="resumen">
      <SectionHeading
        numero="01 · Resumen ejecutivo"
        titulo="Un solo lugar para todas las facturas"
        descripcion="Qué problema ataca CentralPay y cómo lo resuelve con una base de datos relacional en Microsoft Access."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <Reveal>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-destructive/15 text-destructive">
                    <FileWarning className="size-5" />
                  </span>
                  El problema
                </CardTitle>
              </CardHeader>
              <CardContent className="text-base leading-relaxed text-muted-foreground">
                Las facturas de los servicios del hogar —luz, agua, internet,
                teléfono y gas— llegan por canales distintos: papel, correo
                electrónico y aplicaciones de cada proveedor. El resultado es
                una gestión dispersa: vencimientos que se pasan, pagos
                duplicados y ninguna visión global de cuánto se gasta por mes.
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Lightbulb className="size-5" />
                  </span>
                  La solución
                </CardTitle>
              </CardHeader>
              <CardContent className="text-base leading-relaxed text-muted-foreground">
                CentralPay centraliza usuarios, proveedores, servicios,
                facturas y pagos en una única base de datos Access, con
                formularios simples para cargar la información e informes que
                responden al instante cuánto se debe, a quién y desde cuándo.
              </CardContent>
            </Card>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-lg">Ficha del proyecto</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableBody>
                  {RESUMEN_PROYECTO.map(({ campo, valor }) => (
                    <TableRow key={campo}>
                      <TableCell className="w-44 font-medium text-primary">
                        {campo}
                      </TableCell>
                      <TableCell className="whitespace-normal text-muted-foreground">
                        {valor}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
