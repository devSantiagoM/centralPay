import {
  BarChart3,
  Building2,
  CreditCard,
  FileText,
  LayoutDashboard,
  PlugZap,
  Search,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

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
import { FORMULARIOS } from "@/lib/site-data";

/** Ícono representativo de cada formulario, en el mismo orden que FORMULARIOS. */
const ICONOS_FORMULARIO: LucideIcon[] = [
  LayoutDashboard,
  Users,
  Building2,
  PlugZap,
  FileText,
  CreditCard,
  Wallet,
  Search,
  BarChart3,
];

export function Formularios() {
  return (
    <Section id="formularios">
      <SectionHeading
        numero="04 · Interfaz de carga"
        titulo="9 formularios"
        descripcion="Toda la operación diaria del sistema se hace desde formularios: el usuario final nunca toca las tablas directamente."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FORMULARIOS.map((form, i) => {
          const Icono = ICONOS_FORMULARIO[i];
          return (
            <Reveal key={form.codigo} delay={(i % 3) * 0.07}>
              <Card size="sm" className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Icono className="size-4 shrink-0 text-primary" />
                    {form.titulo}
                    <Badge variant="outline" className="ml-auto font-mono">
                      {form.codigo}
                    </Badge>
                  </CardTitle>
                  <CardDescription className="font-mono text-xs text-sky-400">
                    {form.nombre}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-3">
                  <p className="text-muted-foreground">{form.descripcion}</p>
                  {/* La captura aparece sola al guardar el archivo indicado
                      en public/capturas (ver LEEME.txt en esa carpeta). */}
                  <ImagePlaceholder
                    label={`Captura: ${form.nombre} en vista Formulario`}
                    src={form.captura}
                    className="mt-auto"
                  />
                </CardContent>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
