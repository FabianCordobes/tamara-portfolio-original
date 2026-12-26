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
  numero: string;
  marca: string;
  categoria: string;
  descripcion: string;
  enfoque: string[];
  metrica?: string;
  piezas?: PiezaGrafica[];
  grupos?: GrupoPublicaciones[];
}

const PROYECTOS_MARCA: MarcaProyecto[] = [
  {
    id: "full-medios",
    numero: "01",
    marca: "Full Medios",
    categoria: "Medios · Comunicación digital",
    descripcion: "Gestión de comunicación y difusión digital para ampliar el alcance de los contenidos y conectar con nuevas audiencias.",
    enfoque: ["Difusión de contenidos", "Comunicación digital", "Alcance orgánico"],
    metrica: "+16.000 vistas orgánicas",
  },
  {
    id: "milpos",
    numero: "02",
    marca: "Milpos",
    categoria: "Educación ambiental · Impacto social",
    descripcion: "Comunicación de campañas ambientales y concientización sobre residuos de aparatos eléctricos y electrónicos (RAEE), con contenidos pensados para escuelas técnicas y la comunidad.",
    enfoque: ["Campañas de concientización", "Contenido educativo", "Comunicación institucional"],
    grupos: [{
      titulo: "Publicaciones de Milpos",
      publicaciones: [
        { label: "Campaña · Día Internacional de la Mujer", url: "https://www.instagram.com/p/DLxlmRdOkio/", tipo: "p" },
      ],
    }],
  },
  {
    id: "movia",
    numero: "03",
    marca: "Movia",
    categoria: "Gestión de marca · Contenidos digitales",
    descripcion: "Caso independiente de comunicación para Movia. Sus publicaciones y piezas se presentan en este espacio, sin mezclarse con las acciones de Milpos.",
    enfoque: ["Contenido para redes", "Identidad de marca", "Comunicación digital"],
  },
  {
    id: "marca-personal",
    numero: "04",
    marca: "Tamara Atadía",
    categoria: "Marca personal · Música · Formación",
    descripcion: "Desarrollo y difusión de la identidad artística y profesional de Tamara Atadía, integrando formación musical, presentaciones y promoción de su propuesta.",
    enfoque: ["Marca personal", "Promoción artística", "Comunicación de talleres"],
    piezas: [
      { src: "/images/projects/tamara-atadia-taller-musica.webp", alt: "Flyer del Taller de Música y Canto coordinado por Tamara Atadía", label: "Formación · Taller de música y canto" },
      { src: "/images/projects/tamara-atadia-evento-la-dispensa.webp", alt: "Flyer de presentación de Tamara Atadía en La Dispensa", label: "Marca personal · Presentación en La Dispensa" },
    ],
    grupos: [
      {
        titulo: "Tamms Oficial · Marca personal",
        publicaciones: [
          { label: "Reel · Tamms Oficial", url: "https://www.instagram.com/reel/DL96zPcOJjJ/", tipo: "reel" },
          { label: "Reel · Tamms Oficial", url: "https://www.instagram.com/reel/DQ7Eqkdkci4/", tipo: "reel" },
          { label: "Publicación · Tamms Oficial", url: "https://www.instagram.com/p/DMlB4jmuRwc/", tipo: "p" },
        ],
      },
      {
        titulo: "Canal 22 · Promoción de Tamara Atadía",
        publicaciones: [
          { label: "Publicación promocional · Canal 22", url: "https://www.instagram.com/p/DQPqZ_7ERWW/", tipo: "p" },
        ],
      },
    ],
  },
  {
    id: "produccion-cultural",
    numero: "05",
    marca: "Producción cultural",
    categoria: "Eventos · Música en vivo",
    descripcion: "Comunicación y difusión de propuestas culturales y eventos musicales, acompañando la identidad de cada fecha con piezas gráficas y contenido para redes.",
    enfoque: ["Difusión de eventos", "Piezas promocionales", "Agenda cultural"],
    piezas: [
      { src: "/images/projects/produccion-cultural-cinema-rock.webp", alt: "Flyer de Cinema Rock presenta Abuela Chola y Vaga Certeza Band", label: "Cinema Rock · Agenda musical" },
    ],
    grupos: [{
      titulo: "Producción cultural · Publicaciones",
      publicaciones: [
        { label: "Reel · Producción cultural", url: "https://www.instagram.com/reel/DcMUymMxdsP/", tipo: "reel" },
      ],
    }],
  },
];

function InstagramPreview({ post, index }: { post: Publicacion; index: number }) {
  const shortcode = post.url.match(/instagram\.com\/(?:p|reel)\/([^/?]+)/)?.[1];
  const embedUrl = shortcode ? `https://www.instagram.com/${post.tipo}/${shortcode}/embed/?hidecaption=true` : post.url;
  return (
    <figure className="cm-post-card">
      <div className="cm-post-card-top">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <strong>{post.label}</strong>
      </div>
      <div className="cm-post-frame">
        <iframe src={embedUrl} title={post.label} loading="lazy" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen />
      </div>
      <figcaption><a href={post.url} target="_blank" rel="noopener noreferrer">Ver publicación original ↗</a></figcaption>
    </figure>
  );
}

function GraphicPreview({ piece }: { piece: PiezaGrafica }) {
  return (
    <figure className="cm-piece-card">
      <div className="cm-piece-frame">
        <Image src={piece.src} alt={piece.alt} fill sizes="(max-width: 760px) 90vw, 38vw" />
      </div>
      <figcaption>{piece.label}</figcaption>
    </figure>
  );
}

function CasoMarcaCard({ item }: { item: MarcaProyecto }) {
  const total = (item.piezas?.length ?? 0) + (item.grupos?.reduce((sum, group) => sum + group.publicaciones.length, 0) ?? 0);
  return (
    <article className={`cm-project cm-project-${item.id}`}>
      <div className="cm-project-info">
        <div className="cm-project-kicker"><span>{item.numero} / CASO</span><span>{item.categoria}</span></div>
        <h3>{item.marca}</h3>
        <p className="cm-project-description">{item.descripcion}</p>
        {item.metrica && <p className="cm-project-metric">{item.metrica}</p>}
        <div className="cm-project-focus">
          <span className="eyebrow">Áreas de trabajo</span>
          <ul>{item.enfoque.map((entry) => <li key={entry}>{entry}</li>)}</ul>
        </div>
        {item.grupos?.map((group) => (
          <div className="cm-project-links" key={group.titulo}>
            <h4>{group.titulo}</h4>
            {group.publicaciones.map((post, index) => (
              <a key={post.url} href={post.url} target="_blank" rel="noopener noreferrer">
                <span>{String(index + 1).padStart(2, "0")}</span>{post.label}<span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="cm-project-work" aria-label={`Piezas y publicaciones de ${item.marca}`}>
        <div className="cm-project-work-heading">
          <span className="eyebrow">Selección de contenido</span>
          <span>{total ? `${String(total).padStart(2, "0")} piezas` : "Caso de marca"}</span>
        </div>
        {item.piezas?.length ? (
          <div className="cm-piece-grid">{item.piezas.map((piece) => <GraphicPreview key={piece.src} piece={piece} />)}</div>
        ) : null}
        {item.grupos?.map((group) => (
          <section className="cm-project-post-group" key={group.titulo}>
            <h4>{group.titulo}</h4>
            <div className="cm-post-grid">{group.publicaciones.map((post, index) => <InstagramPreview key={post.url} post={post} index={index} />)}</div>
          </section>
        ))}
        {!item.piezas?.length && !item.grupos?.length ? (
          <div className="cm-project-empty">
            <span className="eyebrow">Movia · Caso independiente</span>
            <strong>Contenido de marca</strong>
            <p>Las publicaciones de Movia se incorporan únicamente en este espacio para mantener su portfolio separado de Milpos.</p>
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
        <header className="cm-section-heading">
          <div><p className="eyebrow">Community Management · Casos seleccionados</p><h2 id="cm-cases-title">Estrategia, contenido y <em>comunicación.</em></h2></div>
          <p>Una selección de proyectos organizada por marca. Cada caso reúne su contexto, enfoque de comunicación y piezas publicadas, sin cruzar identidades ni campañas.</p>
        </header>
        <div className="cm-project-list">{PROYECTOS_MARCA.map((item) => <CasoMarcaCard key={item.id} item={item} />)}</div>
      </div>
    </section>
  );
}
