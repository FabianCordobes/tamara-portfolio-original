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
    categoria: "Medios · Campañas institucionales y streaming",
    metrica: "+16.000 vistas orgánicas",
    descripcionUX: "Ordenamiento de grilla multiplataforma mediante jerarquía tipográfica de alto contraste, códigos QR de descarga inmediata y Reels con subtitulado dinámico palabra por palabra.",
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
    categoria: "Impacto social · Concientización y escuelas",
    metrica: "Articulación educativa",
    descripcionUX: "Traducción de campañas ambientales y gestión de residuos electrónicos (RAEE) en piezas educativas escaneables dirigidas a escuelas técnicas y comunidad.",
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
    categoria: "Educación artística · Cultura y gastronomía",
    descripcionUX: "Comunicación segmentada por franjas etarias para talleres artísticos y diseño comercial orientado a conversión directa mediante etiquetas de precio y llamados claros.",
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
    descripcionUX: "Identidad visual temática por evento, jerarquía clara de fecha, horario y puntos de venta, acompañada de cobertura en historias y resúmenes dinámicos en Reel.",
    flyerSrc: "/images/projects/salamanca-folk.png",
    videoPreviewSrc: "/videos/teaser-cultura-7s.mp4",
    reelPrincipalUrl: "https://www.instagram.com/reel/DCRpbyNRC9B/",
    enlacesMarca: [
      { label: "Reel Agenda / Evento", url: "https://www.instagram.com/reel/DcMUymMxdsP/" },
      { label: "Perfil @tammatadia", url: "https://www.instagram.com/tammatadia/" },
    ],
  },
];

function MediaFallback({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="cm-media-fallback">
      <span aria-hidden="true" className="cm-fallback-mark">TA</span>
      <strong>{title}</strong>
      <span>{detail}</span>
    </div>
  );
}

function ProyectoMedia({ item }: { item: MarcaProyecto }) {
  const [flyerUnavailable, setFlyerUnavailable] = useState(false);
  const [videoUnavailable, setVideoUnavailable] = useState(false);

  return (
    <div className="cm-media-grid">
      <figure className="cm-media-figure">
        <div className="cm-media-frame cm-flyer-frame">
          {flyerUnavailable ? (
            <MediaFallback title="Pieza gráfica" detail="El flyer se incorporará próximamente." />
          ) : (
            <img src={item.flyerSrc} alt={`Pieza gráfica de ${item.marca}`} loading="lazy"
              onError={() => setFlyerUnavailable(true)} />
          )}
        </div>
        <figcaption>01 / Pieza gráfica</figcaption>
      </figure>
      <figure className="cm-media-figure">
        <div className="cm-media-frame cm-video-frame">
          {videoUnavailable ? (
            <MediaFallback title="Preview audiovisual" detail="El video estará disponible próximamente." />
          ) : (
            <video src={item.videoPreviewSrc} poster={item.flyerSrc} autoPlay loop muted playsInline
              preload="none" aria-label={`Preview audiovisual de ${item.marca}`}
              onError={() => setVideoUnavailable(true)} />
          )}
        </div>
        <figcaption>02 / Preview de Reel</figcaption>
      </figure>
    </div>
  );
}

export default function CasosPorMarca() {
  return (
    <section className="section cm-cases-section" aria-labelledby="cm-cases-title">
      <div className="shell">
        <div className="cm-section-heading">
          <div>
            <p className="eyebrow">Selección de trabajos · 01—04</p>
            <h2 id="cm-cases-title">Ideas que toman <em>forma y movimiento.</em></h2>
          </div>
          <p>Una muestra de piezas, campañas y contenidos desarrollados para marcas, proyectos educativos y propuestas culturales.</p>
        </div>

        <div className="cm-case-list">
          {PROYECTOS_MARCA.map((item, index) => (
            <article key={item.id} className={`cm-case cm-case-${item.id}`}>
              <div className="cm-case-copy">
                <div className="cm-case-meta">
                  <span className="eyebrow">Caso {String(index + 1).padStart(2, "0")}</span>
                  <span>{item.categoria}</span>
                </div>
                <h3>{item.marca}</h3>
                {item.metrica && <p className="cm-case-metric">{item.metrica}</p>}
                <p className="cm-case-description">{item.descripcionUX}</p>
                <a className="cm-primary-link" href={item.reelPrincipalUrl} target="_blank" rel="noopener noreferrer">
                  Ver publicación destacada <span aria-hidden="true">↗</span>
                </a>
                <div className="cm-post-links" aria-label={`Más publicaciones de ${item.marca}`}>
                  {item.enlacesMarca.map(post => (
                    <a key={post.url} href={post.url} target="_blank" rel="noopener noreferrer">{post.label} ↗</a>
                  ))}
                </div>
              </div>
              <ProyectoMedia item={item} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
