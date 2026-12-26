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

interface GrupoPublicaciones {
  titulo: string;
  publicaciones: Publicacion[];
}

interface MarcaProyecto {
  id: string;
  marca: string;
  categoria: string;
  descripcion: string;
  metrica?: string;
  piezas?: PiezaGrafica[];
  grupos?: GrupoPublicaciones[];
}

const PROYECTOS_MARCA: MarcaProyecto[] = [
  {
    id: "full-medios",
    marca: "Full Medios",
    categoria: "Comunicación digital · Difusión",
    descripcion:
      "Trabajo de comunicación y difusión digital para Full Medios. Este caso se presenta de forma independiente: no incluye las acciones de Canal 22, que corresponden a la promoción de la marca personal de Tamara Atadía.",
    metrica: "+16.000 vistas orgánicas",
  },
  {
    id: "milpos",
    marca: "Milpos",
    categoria: "Impacto social · Educación ambiental",
    descripcion:
      "Comunicación de campañas ambientales y educación sobre residuos electrónicos (RAEE), con piezas dirigidas a escuelas técnicas y a la comunidad.",
    grupos: [
      {
        titulo: "Milpos · Publicaciones",
        publicaciones: [
          { label: "Día Internacional de la Mujer", url: "https://www.instagram.com/p/DLxlmRdOkio/", tipo: "p" },
        ],
      },
    ],
  },
  {
    id: "marca-personal",
    marca: "Tamara Atadía",
    categoria: "Marca personal · Identidad artística y formación",
    descripcion:
      "Comunicación de la identidad artística y profesional de Tamara Atadía: formación musical, presentaciones y difusión de su propuesta. Las piezas de Tamms Oficial forman parte de este mismo universo de marca personal.",
    piezas: [
      {
        src: "/images/projects/tamara-atadia-taller-musica.webp",
        alt: "Flyer del Taller de Música y Canto coordinado por Tamara Atadía",
        label: "Formación · Taller de música y canto",
      },
      {
        src: "/images/projects/tamara-atadia-evento-la-dispensa.webp",
        alt: "Flyer de presentación de Tamara Atadía en La Dispensa",
        label: "Identidad artística · Presentación en La Dispensa",
      },
    ],
    grupos: [
      {
        titulo: "Tamms Oficial · Marca personal y formación",
        publicaciones: [
          { label: "Tamms Oficial · Reel", url: "https://www.instagram.com/reel/DL96zPcOJjJ/", tipo: "reel" },
          { label: "Tamms Oficial · Reel", url: "https://www.instagram.com/reel/DQ7Eqkdkci4/", tipo: "reel" },
          { label: "Tamms Oficial · Taller", url: "https://www.instagram.com/p/DMlB4jmuRwc/", tipo: "p" },
        ],
      },
      {
        titulo: "Canal 22 · Promoción de Tamara Atadía",
        publicaciones: [
          { label: "Canal 22 · Publicación promocional", url: "https://www.instagram.com/p/DQPqZ_7ERWW/", tipo: "p" },
        ],
      },
    ],
  },
  {
    id: "produccion-cultural",
    marca: "Producción cultural · Eventos",
    categoria: "Agenda cultural · Música en vivo",
    descripcion:
      "Difusión gráfica y digital de propuestas culturales y eventos musicales. Este material se mantiene separado de la comunicación de marca personal de Tamara Atadía.",
    piezas: [
      {
        src: "/images/projects/produccion-cultural-cinema-rock.webp",
        alt: "Flyer de Cinema Rock presenta Abuela Chola y Vaga Certeza Band",
        label: "Cinema Rock · Agenda musical",
      },
    ],
    grupos: [
      {
        titulo: "Producción cultural · Publicaciones",
        publicaciones: [
          { label: "Agenda cultural · Reel", url: "https://www.instagram.com/reel/DcMUymMxdsP/", tipo: "reel" },
        ],
      },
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
        {item.metrica ? <p className="cm-case-metric">{item.metrica}</p> : null}
        {item.grupos?.map((group) => (
          <div className="cm-post-group" key={group.titulo}>
            <h4>{group.titulo}</h4>
            <div className="cm-post-links" aria-label={group.titulo}>
              {group.publicaciones.map((post, postIndex) => (
                <a key={post.url} href={post.url} target="_blank" rel="noopener noreferrer">
                  <span>{String(postIndex + 1).padStart(2, "0")}</span>
                  {post.label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="cm-case-gallery" aria-label={`Contenido de ${item.marca}`}>
        {item.piezas?.map((piece) => <GraphicPreview key={piece.src} piece={piece} />)}
        {item.grupos?.map((group) => (
          <section className="cm-gallery-group" key={group.titulo} aria-label={group.titulo}>
            <h4>{group.titulo}</h4>
            <div className="cm-gallery-group-grid">
              {group.publicaciones.map((post, postIndex) => (
                <InstagramPreview key={post.url} post={post} index={postIndex} />
              ))}
            </div>
          </section>
        ))}
        {!item.piezas?.length && !item.grupos?.length ? (
          <div className="cm-gallery-note">
            <span className="eyebrow">Caso de comunicación</span>
            <strong>Resultados y difusión</strong>
            <p>La selección visual de este proyecto se mantiene separada de las publicaciones de otras marcas.</p>
          </div>
        ) : null}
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
