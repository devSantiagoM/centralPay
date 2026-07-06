"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Barra de progreso de lectura fija en el borde superior de la pantalla. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-primary"
      style={{ scaleX }}
    />
  );
}
