"use client";

import { useState } from "react";

interface MarcaProyecto {
  id: string;
  marca: string;
  categoria: string;
  metrica?: string;
  descripcionUX: string;
  flyerSrc: string;
  videoPreviewSrc: string;
  reelPrincipalUrl: string;
  enlacesMarca: { label: string; url: string }[];
}

const PROYECTOS_MARCA: MarcaProyecto[] = [
  {
    id: "full-medios",
    marca: "Full Medios & Canal 22 Web",
    categoria: "Medios · Campañas Institucionales y Streaming",
    metrica: "+16.000 vistas orgánicas",
    descripcionUX:
      "Ordenamiento de grilla multiplataforma mediante jerarquía tipográfica de alto contraste, códigos QR de descarga inmediata y Reels con subtitulado dinámico palabra por palabra.",
    flyerSrc: "/images/projects/full-medios-app.png",
    videoPreviewSrc: "/videos/teaser-full-medios-7s.mp4",
    reelPrincipalUrl: "https://www.instagram.com/reel/DIuNLGRpiIV/",
    enlacesMarca: [
      { label: "Reel Campaña Solidaria", url: "https://www.instagram.com/reel/DHbO61Ys9r6/" },
      { label: "Post de Feed", url: "https://www.instagram.com/p/DQPqZ_7ERWW/" },
    ],
  },
  {
    id: "milpos",
    marca: "Milpos",
    categoria: "Impacto Social · Concientización y Escuelas",
    metrica: "Articulación educativa",
    descripcionUX:
      "Traducción de campañas ambientales y gestión de residuos electrónicos (RAEE) en piezas educativas escaneables dirigidas a escuelas técnicas y comunidad.",
    flyerSrc: "/images/projects/milpos-flyer.png",
    videoPreviewSrc: "/videos/teaser-milpos-7s.mp4",
    reelPrincipalUrl: "https://www.instagram.com/reel/DFnME3vMD42/",
    enlacesMarca: [
      { label: "Carrusel / Post 1", url: "https://www.instagram.com/p/DG9gwZIsFNP/" },
      { label: "Carrusel / Post 2", url: "https://www.instagram.com/p/DA0wr2hR3fq/" },
      { label: "Carrusel / Post 3", url: "https://www.instagram.com/p/DLxlmRdOkio/" },
    ],
  },
  {
    id: "tamms",
    marca: "Tamms Oficial & Talleres Formativos",
    categoria: "Educación Artística · Cultura y Gastronomía",
    descripcionUX:
      "Comunicación segmentada por franjas etarias para talleres artísticos y diseño comercial orientado a conversión directa mediante etiquetas de precio y llamados claros.",
    flyerSrc: "/images/projects/tamms-taller.png",
    videoPreviewSrc: "/videos/teaser-tamms-7s.mp4",
    reelPrincipalUrl: "https://www.instagram.com/reel/DL96zPcOJjJ/",
    enlacesMarca: [
      { label: "Post Taller 1", url: "https://www.instagram.com/p/C-S-uccxMf_/" },
      { label: "Post Taller 2", url: "https://www.instagram.com/p/DMlB4jmuRwc/" },
      { label: "Reel Comunidad", url: "https://www.instagram.com/reel/DQ7Eqkdkci4/" },
    ],
  },
  {
    id: "eventos-cultura",
    marca: "Producción Cultural & Eventos en Vivo",
    categoria: "Brush Fest · La Salamanca Folk · Shows",
    descripcionUX:
      "Identidad visual temática por evento, jerarquía clara de fecha, horario y puntos de venta, acompañada de cobertura en historias y resúmenes dinámicos en Reel.",
    flyerSrc: "/images/projects/salamanca-folk.png",
    videoPreviewSrc: "/videos/teaser-cultura-7s.mp4",
    reelPrincipalUrl: "https://www.instagram.com/reel/DCRpbyNRC9B/",
    enlacesMarca: [
      { label: "Reel Agenda / Evento", url: "https://www.instagram.com/reel/DcMUymMxdsP/" },
      { label: "Perfil @tammatadia", url: "https://www.instagram.com/tammatadia/" },
    ],
  },
];

function MediaFallback({ label }: { label: string }) {
  return (
    <div className="flex h-full min-h-0 flex-col items-center justify-center bg-gradient-to-br from-violet-50 via-white to-zinc-100 p-5 text-center">
      <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-violet-200 bg-white text-xl text-violet-700" aria-hidden="true">
        ✳
      </span>
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-700">Material en preparación</span>
      <span className="mt-2 max-w-[16rem] text-xs leading-relaxed text-zinc-500">{label}</span>
    </div>
  );
}

function ProyectoMedia({ item }: { item: MarcaProyecto }) {
  const [flyerUnavailable, setFlyerUnavailable] = useState(false);
  const [videoUnavailable, setVideoUnavailable] = useState(false);

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4">
      <div className="flex aspect-[4/5] min-w-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
        {flyerUnavailable ? (
          <MediaFallback label="El flyer de este caso se incorporará próximamente." />
        ) : (
          <img
            src={item.flyerSrc}
            alt={`Flyer de ${item.marca}`}
            className="h-full w-full object-contain"
            loading="lazy"
            onError={() => setFlyerUnavailable(true)}
          />
        )}
      </div>

      <div className="flex min-w-0 flex-col">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
          {videoUnavailable ? (
            <MediaFallback label="El preview audiovisual estará disponible próximamente." />
          ) : (
            <video
              src={item.videoPreviewSrc}
              poster={item.flyerSrc}
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              aria-label={`Preview audiovisual de ${item.marca}`}
              onError={() => setVideoUnavailable(true)}
              className="h-full w-full object-cover"
            />
          )}
        </div>
        <span className="mt-2 text-center text-[10px] font-medium tracking-wide text-zinc-500">
          Preview 7s · Reel
        </span>
      </div>
    </div>
  );
}

export default function CasosPorMarca() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="casos-marca-title">
      <div className="mb-10 border-b border-zinc-200 pb-6">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-violet-700">
          Portfolio interactivo · Brand &amp; UX Content
        </span>
        <h2 id="casos-marca-title" className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Casos por marca: flyer + preview audiovisual
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-600">
          Cada proyecto integra diseño gráfico con jerarquía visual clara y edición dinámica de video pensada para retener atención en los primeros segundos.
        </p>
      </div>

      <div className="space-y-6 sm:space-y-8">
        {PROYECTOS_MARCA.map((item, index) => (
          <article
            key={item.id}
            className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-6 md:grid-cols-12 md:gap-7 lg:p-7"
          >
            <div className="space-y-4 md:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-violet-50 px-3 py-1.5 text-[11px] font-semibold leading-relaxed text-violet-700">
                  {item.categoria}
                </span>
                {item.metrica && (
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-700">
                    {item.metrica}
                  </span>
                )}
              </div>

              <div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  Caso {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="text-xl font-bold leading-snug tracking-tight text-zinc-900 sm:text-2xl">
                  {item.marca}
                </h3>
              </div>

              <p className="text-sm leading-7 text-zinc-600">{item.descripcionUX}</p>

              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={item.reelPrincipalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-violet-700 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
                >
                  Ver Reel principal ↗
                </a>
                {item.enlacesMarca.map((post) => (
                  <a
                    key={post.url}
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg border border-zinc-300 px-3 py-2.5 text-xs font-medium text-zinc-700 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
                  >
                    {post.label} ↗
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-7">
              <ProyectoMedia item={item} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
