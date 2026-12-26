"use client";

import Image from "next/image";

interface Publicacion {
  label: string;
  url: string;
  tipo: "p" | "reel";
}

interface PiezaGrafica {
  src: string;
  alt: string;
  label: string;
}

interface MarcaProyecto {
  id: string;
  marca: string;
  categoria: string;
  descripcion: string;
  publicaciones: Publicacion[];
  piezas?: PiezaGrafica[];
}

const PROYECTOS_MARCA: MarcaProyecto[] = [
  {
    id: "full-medios",
    marca: "Full Medios · Canal 22",
    categoria: "Comunicación digital · Difusión",
    descripcion:
      "Producción y difusión de contenidos para medios y proyectos digitales. Las acciones vinculadas a Canal 22 se presentan aquí como parte de la promoción de la marca personal de Tamara Atadía, no como una marca independiente.",
    publicaciones: [
      { label: "Canal 22 · Publicación", url: "https://www.instagram.com/p/DQPqZ_7ERWW/", tipo: "p" },
    ],
  },
  {
    id: "milpos",
    marca: "Milpos",
    categoria: "Impacto social · Educación ambiental",
    descripcion:
      "Comunicación de campañas ambientales y educación sobre residuos electrónicos (RAEE), con piezas dirigidas a escuelas técnicas y a la comunidad.",
    publicaciones: [
      { label: "Día Internacional de la Mujer", url: "https://www.instagram.com/p/DLxlmRdOkio/", tipo: "p" },
    ],
  },
  {
    id: "marca-personal",
    marca: "Tamara Atadía",
    categoria: "Marca personal · Identidad artística y formación",
    descripcion:
      "Piezas que presentan la identidad artística de Tamara Atadía, sus propuestas de formación musical y sus presentaciones. Las publicaciones de Tamms Oficial se agrupan aquí como parte de su actividad profesional y marca personal.",
    piezas: [
      {
        src: "/images/projects/tamara-atadia-taller-musica.webp",
        alt: "Flyer del Taller de Música y Canto coordinado por Tamara Atadía",
        label: "Taller de música y canto",
      },
      {
        src: "/images/projects/tamara-atadia-evento-la-dispensa.webp",
        alt: "Flyer de presentación de Tamara Atadía en La Dispensa",
        label: "Presentación en La Dispensa",
      },
    ],
    publicaciones: [
      { label: "Tamms Oficial · Reel 1", url: "https://www.instagram.com/reel/DL96zPcOJjJ/", tipo: "reel" },
      { label: "Tamms Oficial · Reel 2", url: "https://www.instagram.com/reel/DQ7Eqkdkci4/", tipo: "reel" },
      { label: "Tamms Oficial · Taller", url: "https://www.instagram.com/p/DMlB4jmuRwc/", tipo: "p" },
    ],
  },
  {
    id: "produccion-cultural",
    marca: "Producción cultural · Eventos",
    categoria: "Agenda cultural · Música en vivo",
    descripcion:
      "Comunicación visual de eventos y propuestas musicales. Cada pieza se presenta como parte de la producción cultural, diferenciada de la promoción de la marca personal.",
    piezas: [
      {
        src: "/images/projects/produccion-cultural-cinema-rock.webp",
        alt: "Flyer de Cinema Rock presenta Abuela Chola y Vaga Certeza Band",
        label: "Cinema Rock · Agenda musical",
      },
    ],
    publicaciones: [
      { label: "Agenda cultural · Reel", url: "https://www.instagram.com/reel/DcMUymMxdsP/", tipo: "reel" },
    ],
  },
];

function instagramEmbedUrl(post: Publicacion) {
  const shortcode = post.url.match(/instagram\.com\/(?:p|reel)\/([^/?]+)/)?.[1];
  return shortcode
    ? `https://www.instagram.com/${post.tipo}/${shortcode}/embed/?hidecaption=true`
    : post.url;
}

function InstagramPreview({ post, index }: { post: Publicacion; index: number }) {
  return (
    <figure className="cm-embedded-post">
      <div className="cm-embedded-post-heading">
        <span className="cm-embedded-post-number">{String(index + 1).padStart(2, "0")}</span>
        <strong>{post.label}</strong>
      </div>
      <div className="cm-instagram-content" aria-label={`Vista previa: ${post.label}`}>
        <iframe
          src={instagramEmbedUrl(post)}
          title={`Publicación de Instagram: ${post.label}`}
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <figcaption>
        <a href={post.url} target="_blank" rel="noopener noreferrer">
          Abrir publicación original ↗
        </a>
      </figcaption>
    </figure>
  );
}

function GraphicPreview({ piece }: { piece: PiezaGrafica }) {
  return (
    <figure className="cm-graphic-preview">
      <div className="cm-graphic-frame">
        <Image src={piece.src} alt={piece.alt} fill sizes="(max-width: 760px) 90vw, 36vw" />
      </div>
      <figcaption>{piece.label}</figcaption>
    </figure>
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
        <p className="cm-case-description">{item.descripcion}</p>
        <div className="cm-post-links" aria-label={`Publicaciones de ${item.marca}`}>
          {item.publicaciones.map((post, postIndex) => (
            <a key={post.url} href={post.url} target="_blank" rel="noopener noreferrer">
              <span>{String(postIndex + 1).padStart(2, "0")}</span>
              {post.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
      <div className="cm-case-gallery" aria-label={`Contenido de ${item.marca}`}>
        {item.piezas?.map((piece) => <GraphicPreview key={piece.src} piece={piece} />)}
        {item.publicaciones.map((post, postIndex) => (
          <InstagramPreview key={post.url} post={post} index={postIndex} />
        ))}
      </div>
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
            <h2 id="cm-cases-title">Cada marca, <em>su propia historia.</em></h2>
          </div>
          <p>
            Campañas, publicaciones y piezas gráficas organizadas por marca. Cada proyecto
            conserva su propio contenido y contexto.
          </p>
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
