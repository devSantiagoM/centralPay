# CentralPay — Sitio de presentación

Sitio one-page para exponer el proyecto académico **CentralPay — Sistema de
Gestión Centralizada de Facturas y Pagos** (Microsoft Access), de la materia
*Introducción a los Sistemas de Gestión de Bases de Datos* — año lectivo 2026.

Autores: Santiago Martínez, Lucas Sosa y Sophia Monte Domecq.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4
- [shadcn/ui](https://ui.shadcn.com) (Card, Badge, Tabs, Table, Button, …)
- [lucide-react](https://lucide.dev) para íconos
- [framer-motion](https://motion.dev) para las animaciones de aparición

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrir <http://localhost:3000>. Para la exposición conviene usar F11
(pantalla completa) en el navegador del proyector.

## Estructura

- `app/page.tsx` — arma la página con todas las secciones.
- `components/sections/` — una sección por archivo (Hero, Resumen, Modelo ER,
  Unidades, Formularios, Informes, Consultas SQL, Conclusiones, Footer).
- `lib/site-data.ts` — **todo el contenido editable** (textos, unidades,
  formularios, informes y las 35 consultas). Para corregir un texto, buscarlo acá.
- `components/navbar.tsx` — menú fijo con scrollspy (resalta la sección visible).
- `components/scroll-progress.tsx` — barra de progreso de scroll.

## Cómo insertar las capturas de Access

Las rutas ya están cableadas: solo hay que guardar las imágenes en
`public/capturas/` con los nombres exactos que lista
`public/capturas/LEEME.txt` (ej: `f-01-usuarios.png`,
`diagrama-relaciones.png`, `inf-reporte-usuario.png`). Al recargar la
página, cada captura reemplaza automáticamente a su placeholder.
