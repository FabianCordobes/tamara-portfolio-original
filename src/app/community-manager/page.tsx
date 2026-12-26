import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import CasosPorMarca from "@/components/sections/CasosPorMarca";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = {
  title: "Community Manager & UX Content | Casos por marca",
  description: "Selección de campañas, piezas gráficas, Reels y publicaciones desarrolladas para marcas, proyectos culturales y medios.",
  alternates: { canonical: "/community-manager" },
};

export default function CommunityManagerPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contenido · Comunicación visual · Community Management"
        title={<>Marcas con identidad. Contenidos con <em>intención.</em></>}
        description="Una selección de trabajos en comunicación digital, diseño de piezas y contenido audiovisual. Cada proyecto responde a una marca, una audiencia y un objetivo."
      >
        <Link href="/proyectos" className="text-link">← Ver proyectos y experiencia</Link>
      </PageIntro>
      <CasosPorMarca />
      <CtaBand eyebrow="¿Trabajamos juntos?" title="Una buena idea merece una buena comunicación."
        description="Si buscás desarrollar contenido para tu marca o proyecto, podemos conversar."
        href="/contacto" label="Hablemos de tu proyecto" />
    </>
  );
}
