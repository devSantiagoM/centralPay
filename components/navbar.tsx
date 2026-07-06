"use client";

import { useEffect, useState } from "react";
import { Wallet } from "lucide-react";

import { Button } from "@/components/ui/button";
import { NAV_ITEMS } from "@/lib/site-data";
import { cn } from "@/lib/utils";

/**
 * Navbar fijo con scrollspy: observa las secciones con IntersectionObserver
 * y resalta el enlace de la sección visible.
 */
export function Navbar() {
  const [activa, setActiva] = useState<string>(NAV_ITEMS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiva(entry.target.id);
          }
        }
      },
      // Franja central de la pantalla: la sección que la ocupa es la activa.
      { rootMargin: "-40% 0px -55% 0px" }
    );

    for (const { id } of NAV_ITEMS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-2 font-heading text-sm font-semibold tracking-tight"
        >
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Wallet className="size-4" />
          </span>
          CentralPay
        </a>

        <div className="ml-auto flex items-center gap-1 overflow-x-auto">
          {NAV_ITEMS.map((item) => (
            <Button
              key={item.id}
              asChild
              variant="ghost"
              size="sm"
              className={cn(
                "shrink-0 text-muted-foreground",
                activa === item.id &&
                  "bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
              )}
            >
              <a href={`#${item.id}`}>{item.label}</a>
            </Button>
          ))}
        </div>
      </nav>
    </header>
  );
}
