import { CheckCircle2, Quote } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Section, SectionHeading } from "@/components/section";
import { Card, CardContent } from "@/components/ui/card";
import { CONCLUSION, LOGROS } from "@/lib/site-data";

export function Conclusiones() {
  return (
    <Section id="conclusiones">
      <SectionHeading
        numero="07 · Cierre del proyecto"
        titulo="Conclusiones"
        descripcion="Lo que quedó construido y lo que este diseño permite hacia adelante."
      />

      <div className="grid gap-3 sm:grid-cols-2">
        {LOGROS.map((logro, i) => (
          <Reveal key={logro} delay={(i % 2) * 0.06}>
            <div className="flex h-full items-start gap-3 rounded-xl bg-card p-4 ring-1 ring-foreground/10">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
              <p className="text-sm text-card-foreground">{logro}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8">
        <Card className="border-primary/25 bg-primary/5">
          <CardContent className="relative px-6 py-2 sm:px-10">
            <Quote
              aria-hidden
              className="absolute top-0 left-3 size-8 -scale-x-100 text-primary/30"
            />
            <p className="text-base leading-relaxed text-pretty sm:text-lg">
              {CONCLUSION}
            </p>
          </CardContent>
        </Card>
      </Reveal>
    </Section>
  );
}
