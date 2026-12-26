import type { Metadata } from "next";
import Link from "next/link";
import CasosPorMarca from "@/components/sections/CasosPorMarca";

export const metadata: Metadata = {
  title: "Community Manager & UX Content | Casos por marca",
  description:
    "Selección de campañas, piezas gráficas, Reels y publicaciones reales desarrolladas para marcas, proyectos culturales y medios.",
  alternates: { canonical: "/community-manager" },
};

export default function CommunityManagerPage() {
  return (
    <main className="min-h-screen bg-white">
      <header className="mx-auto flex max-w-6xl flex-col gap-5 px-4 pb-2 pt-10 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
        <div>
          <Link href="/proyectos" className="text-xs font-medium text-zinc-500 transition hover:text-violet-700">
            ← Volver a proyectos
          </Link>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-violet-700">
            Tamara Atadía · Portfolio profesional
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Community Manager <span className="text-violet-700">&amp;</span> UX Content
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-600">
            Campañas, contenido y comunicación visual organizados por marca. Explorá las piezas y accedé directamente a las publicaciones originales.
          </p>
        </div>
        <Link
          href="/contacto?motivo=empleo#formulario"
          className="inline-flex w-fit items-center rounded-lg border border-zinc-300 px-4 py-2.5 text-xs font-semibold text-zinc-800 transition hover:border-violet-300 hover:bg-violet-50"
        >
          Contactar ↗
        </Link>
      </header>
      <CasosPorMarca />
    </main>
  );
}
