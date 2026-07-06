import { ArrowUp, Wallet } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ANIO, AUTORES, MATERIA } from "@/lib/site-data";

export function Footer() {
  return (
    <footer id="cierre" className="border-t border-border/60 bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-14 text-center sm:px-6">
        <p className="flex items-center gap-2 font-heading text-xl font-semibold">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Wallet className="size-4" />
          </span>
          CentralPay
        </p>

        <div className="space-y-1 text-sm text-muted-foreground">
          <p>{AUTORES.join(" · ")}</p>
          <p>
            {MATERIA} — Año lectivo {ANIO}
          </p>
        </div>

        <Button asChild variant="outline" size="sm">
          <a href="#inicio">
            <ArrowUp data-icon="inline-start" />
            Volver arriba
          </a>
        </Button>

        <Separator className="max-w-md" />

        <p className="text-xs text-muted-foreground">
          © {ANIO} {AUTORES[0]}, {AUTORES[1]} &amp; {AUTORES[2]} — CentralPay —
          Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
