"use client";

interface MarcaProyecto {
  id: string;
  marca: string;
  categoria: string;
  metrica?: string;
  descripcionUX: string;
  flyerSrc: string;
  videoPreviewSrc: string;
  reelPrincipalUrl: string;
  enlacesMarca: { label: string; url: string; embedUrl?: string }[];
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
      { label: "Reel Campaña Solidaria", url: "https://www.instagram.com/reel/DHbO61Ys9r6/", embedUrl: "https://www.instagram.com/reel/DHbO61Ys9r6/embed/" },
      { label: "Post de Feed", url: "https://www.instagram.com/p/DQPqZ_7ERWW/", embedUrl: "https://www.instagram.com/p/DQPqZ_7ERWW/embed/" },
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
      { label: "Carrusel / Post 1", url: "https://www.instagram.com/p/DG9gwZIsFNP/", embedUrl: "https://www.instagram.com/p/DG9gwZIsFNP/embed/" },
      { label: "Carrusel / Post 2", url: "https://www.instagram.com/p/DA0wr2hR3fq/", embedUrl: "https://www.instagram.com/p/DA0wr2hR3fq/embed/" },
      { label: "Carrusel / Post 3", url: "https://www.instagram.com/p/DLxlmRdOkio/", embedUrl: "https://www.instagram.com/p/DLxlmRdOkio/embed/" },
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
      { label: "Reel destacado", url: "https://www.instagram.com/reel/DL96zPcOJjJ/", embedUrl: "https://www.instagram.com/reel/DL96zPcOJjJ/embed/" },
      { label: "Post Taller 1", url: "https://www.instagram.com/p/C-S-uccxMf_/", embedUrl: "https://www.instagram.com/p/C-S-uccxMf_/embed/" },
      { label: "Post Taller 2", url: "https://www.instagram.com/p/DMlB4jmuRwc/", embedUrl: "https://www.instagram.com/p/DMlB4jmuRwc/embed/" },
      { label: "Reel Comunidad", url: "https://www.instagram.com/reel/DQ7Eqkdkci4/", embedUrl: "https://www.instagram.com/reel/DQ7Eqkdkci4/embed/" },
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
      { label: "Reel Agenda / Evento", url: "https://www.instagram.com/reel/DcMUymMxdsP/", embedUrl: "https://www.instagram.com/reel/DcMUymMxdsP/embed/" },
      { label: "Perfil @tammatadia", url: "https://www.instagram.com/tammatadia/" },
    ],
  },
];

function InstagramPreviews({ item }: { item: MarcaProyecto }) {
  const posts = item.enlacesMarca.filter(post => post.embedUrl);

  return (
    <div className="cm-card-previews" aria-label={`Publicaciones de ${item.marca}`}>
      {posts.map((post, index) => (
        <article className="cm-embedded-post" key={post.url}>
          <div className="cm-embedded-post-heading">
            <span className="cm-embedded-post-number">{String(index + 1).padStart(2, "0")}</span>
            <strong>{post.label}</strong>
          </div>
          <iframe
            src={post.embedUrl}
            title={`${post.label} — ${item.marca}`}
            loading="lazy"
            allow="encrypted-media"
            allowFullScreen
          />
          <a href={post.url} target="_blank" rel="noopener noreferrer">Ver publicación original ↗</a>
        </article>
      ))}
      {posts.length === 0 && (
        <div className="cm-card-preview-empty">
          <span className="cm-preview-instagram" aria-hidden="true">◎</span>
          <p>Próximamente, nuevas publicaciones.</p>
        </div>
      )}
    </div>
  );
}

function CasoMarcaCard({ item, index }: { item: MarcaProyecto; index: number }) {
  return (
    <article className={`cm-case cm-case-${item.id}`}>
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
        <div className="cm-post-links" aria-label={`Publicaciones de ${item.marca}`}>
          {item.enlacesMarca.map(post => (
            <span className="cm-post-link-item" key={post.url}>
              <a href={post.url} target="_blank" rel="noopener noreferrer">{post.label} ↗</a>
            </span>
          ))}
        </div>
      </div>
      <InstagramPreviews item={item} />
    </article>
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
            <CasoMarcaCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
