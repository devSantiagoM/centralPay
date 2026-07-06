import fs from "node:fs";
import path from "node:path";

import Image from "next/image";
import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  /** Texto que describe la captura (se usa también como texto alternativo). */
  label: string;
  /** Ruta de la captura dentro de /public (ej: "/capturas/f-01-usuarios.png"). */
  src?: string;
  className?: string;
};

/**
 * Muestra la captura si el archivo ya existe en /public; si todavía no está,
 * muestra un recuadro indicando con qué nombre guardarla. Apenas se copia la
 * imagen a public/capturas con ese nombre, aparece sola (recargar la página).
 */
export function ImagePlaceholder({ label, src, className }: ImagePlaceholderProps) {
  const existe = src
    ? fs.existsSync(path.join(process.cwd(), "public", src))
    : false;

  if (src && existe) {
    return (
      <div
        className={cn(
          "relative aspect-video w-full overflow-hidden rounded-lg bg-background/60 ring-1 ring-border",
          className
        )}
      >
        <Image src={src} alt={label} fill className="object-contain" />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-muted/40 p-4 text-muted-foreground",
        className
      )}
    >
      <ImageIcon className="size-6 opacity-60" aria-hidden />
      <span className="text-center text-xs leading-relaxed">{label}</span>
      {src ? (
        <span className="rounded bg-background/60 px-2 py-0.5 text-center font-mono text-[10px]">
          guardar como public{src.replaceAll("/", "\\")}
        </span>
      ) : null}
    </div>
  );
}
