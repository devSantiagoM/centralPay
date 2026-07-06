import { Terminal } from "lucide-react";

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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CATEGORIAS_CONSULTAS } from "@/lib/site-data";

export function ConsultasSQL() {
  return (
    <Section id="consultas">
      <SectionHeading
        numero="06 · El corazón del sistema"
        titulo="35 consultas SQL"
        descripcion="Organizadas en cuatro grupos según la técnica: selección, agrupación, acción y parámetros."
      />

      <Reveal>
        <Tabs defaultValue={CATEGORIAS_CONSULTAS[0].id}>
          <TabsList className="h-auto w-full flex-wrap sm:w-fit">
            {CATEGORIAS_CONSULTAS.map((categoria) => (
              <TabsTrigger
                key={categoria.id}
                value={categoria.id}
                className="px-3 py-1.5"
              >
                {categoria.etiqueta}
                <span className="ml-1 hidden font-mono text-xs text-muted-foreground sm:inline">
                  {categoria.rango}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>

          {CATEGORIAS_CONSULTAS.map((categoria) => (
            <TabsContent key={categoria.id} value={categoria.id}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Terminal className="size-5 text-primary" />
                    Consultas de {categoria.etiqueta.toLowerCase()}
                    <Badge variant="outline" className="ml-1 font-mono">
                      {categoria.rango}
                    </Badge>
                  </CardTitle>
                  <CardDescription>{categoria.resumen}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-16">Nº</TableHead>
                        <TableHead>Nombre</TableHead>
                        <TableHead>Técnica</TableHead>
                        <TableHead>Descripción</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {categoria.consultas.map((consulta) => (
                        <TableRow key={consulta.numero}>
                          <TableCell className="font-mono text-xs text-primary">
                            {consulta.numero}
                          </TableCell>
                          <TableCell className="font-mono text-xs">
                            {consulta.nombre}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="secondary"
                              className="font-mono text-[11px]"
                            >
                              {consulta.tecnica}
                            </Badge>
                          </TableCell>
                          <TableCell className="whitespace-normal text-muted-foreground">
                            {consulta.descripcion}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </Reveal>
    </Section>
  );
}
