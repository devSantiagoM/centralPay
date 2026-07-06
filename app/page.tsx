import { Navbar } from "@/components/navbar";
import { ScrollProgress } from "@/components/scroll-progress";
import { Conclusiones } from "@/components/sections/conclusiones";
import { ConsultasSQL } from "@/components/sections/consultas-sql";
import { Footer } from "@/components/sections/footer";
import { Formularios } from "@/components/sections/formularios";
import { Hero } from "@/components/sections/hero";
import { Informes } from "@/components/sections/informes";
import { ModeloER } from "@/components/sections/modelo-er";
import { ResumenEjecutivo } from "@/components/sections/resumen-ejecutivo";
import { Unidades } from "@/components/sections/unidades";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <ResumenEjecutivo />
        <ModeloER />
        <Unidades />
        <Formularios />
        <Informes />
        <ConsultasSQL />
        <Conclusiones />
      </main>
      <Footer />
    </>
  );
}
