"use client";

import Image from "next/image";

type Publicacion = { label: string; descripcion: string; url: string; tipo: "p" | "reel" };
type Pieza = { src: string; alt: string; label: string; descripcion: string };
type Proyecto = {
  id: string; numero: string; marca: string; categoria: string; descripcion: string;
  areas: string[]; metrica?: string; piezas?: Pieza[]; publicaciones?: Publicacion[];
};

const PROYECTOS: Proyecto[] = [
  {
    id: "full-medios", numero: "01", marca: "Full Medios", categoria: "Medios · Comunicación digital",
    descripcion: "Gestión de contenidos y difusión digital para ampliar el alcance de las publicaciones y conectar con nuevas audiencias.",
    areas: ["Planificación de contenidos", "Difusión digital", "Alcance orgánico"], metrica: "+16.000 vistas orgánicas",
  },
  {
    id: "milpos", numero: "02", marca: "Milpos", categoria: "Educación ambiental · Impacto social",
    descripcion: "Comunicación de campañas ambientales y concientización sobre residuos de aparatos eléctricos y electrónicos (RAEE), con piezas educativas dirigidas a escuelas y comunidad.",
    areas: ["Campañas de concientización", "Contenido educativo", "Comunicación institucional"],
    publicaciones: [
      { label: "Día Internacional de la Mujer", descripcion: "Pieza de comunicación vinculada a la campaña y calendario de contenidos de la marca.", url: "https://www.instagram.com/p/DLxlmRdOkio/", tipo: "p" },
    ],
  },
  {
    id: "movia", numero: "03", marca: "Movia", categoria: "Gestión de marca · Contenidos digitales",
    descripcion: "Caso independiente de comunicación y contenidos para Movia, con una selección propia de trabajos y publicaciones.",
    areas: ["Contenido para redes", "Identidad de marca", "Comunicación digital"],
  },
  {
    id: "tamara-atadia", numero: "04", marca: "Tamara Atadía", categoria: "Marca personal · Música · Formación",
    descripcion: "Comunicación de la identidad artística y profesional de Tamara Atadía, con difusión de propuestas formativas, presentaciones y proyectos musicales. La acción en Canal 22 forma parte de la promoción de su marca personal.",
    areas: ["Marca personal", "Promoción artística", "Difusión de talleres"],
    piezas: [
      { src: "/images/projects/tamara-atadia-taller-musica.webp", alt: "Flyer del Taller de Música y Canto coordinado por Tamara Atadía", label: "Taller de Música y Canto", descripcion: "Comunicación de la propuesta formativa, con información del taller y convocatoria a nuevos participantes." },
      { src: "/images/projects/tamara-atadia-la-dispensa.webp", alt: "Flyer de presentación de Tamara Atadía en La Dispensa", label: "Presentación en La Dispensa", descripcion: "Pieza promocional para difundir una presentación musical y acercar la propuesta artística al público." },
    ],
    publicaciones: [
      { label: "Contenido audiovisual · Tamms Oficial", descripcion: "Reel publicado en el perfil de la artista como parte de la comunicación de su proyecto musical.", url: "https://www.instagram.com/reel/DL96zPcOJjJ/", tipo: "reel" },
      { label: "Contenido audiovisual · Tamms Oficial", descripcion: "Reel de difusión integrado a la presencia digital de la marca personal.", url: "https://www.instagram.com/reel/DQ7Eqkdkci4/", tipo: "reel" },
      { label: "Publicación · Tamms Oficial", descripcion: "Contenido del perfil oficial que acompaña la comunicación de la artista.", url: "https://www.instagram.com/p/DMlB4jmuRwc/", tipo: "p" },
      { label: "Promoción en Canal 22", descripcion: "Acción de difusión en un medio de comunicación para ampliar la visibilidad de la marca personal de Tamara Atadía.", url: "https://www.instagram.com/p/DQPqZ_7ERWW/", tipo: "p" },
    ],
  },
  {
    id: "produccion-cultural", numero: "05", marca: "Producción cultural", categoria: "Eventos · Música en vivo",
    descripcion: "Difusión de propuestas culturales y eventos musicales, acompañando cada fecha con comunicación y piezas promocionales.",
    areas: ["Difusión de eventos", "Piezas promocionales", "Agenda cultural"],
    piezas: [
      { src: "/images/projects/produccion-cultural-cinema-rock.webp", alt: "Afiche de Cinema Rock presenta Abuela Chola y Vaga Certeza Band", label: "Cinema Rock", descripcion: "Afiche de difusión de una fecha musical con presentación de bandas en vivo." },
    ],
    publicaciones: [
      { label: "Registro audiovisual · Producción cultural", descripcion: "Reel asociado a la difusión de propuestas y actividades culturales.", url: "https://www.instagram.com/reel/DcMUymMxdsP/", tipo: "reel" },
    ],
  },
];

function PublicacionCard({ post, index }: { post: Publicacion; index: number }) {
  const shortcode = post.url.match(/instagram\\.com\\/(?:p|reel)\\/([^/?]+)/)?.[1];
  const embedUrl = shortcode ? `https://www.instagram.com/${post.tipo}/${shortcode}/embed/?hidecaption=true` : post.url;
  return <article className="cm-visual-card cm-instagram-card">
    <div className="cm-visual-label"><span>{String(index + 1).padStart(2, "0")}</span>{post.label}</div>
    <p className="cm-visual-description">{post.descripcion}</p>
    <div className="cm-visual-media cm-instagram-media">
      <iframe src={embedUrl} title={post.label} loading="lazy" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen />
    </div>
    <a className="cm-visual-link" href={post.url} target="_blank" rel="noopener noreferrer">Ver publicación en Instagram ↗</a>
  </article>;
}

function PiezaCard({ piece }: { piece: Pieza }) {
  return <article className="cm-visual-card">
    <div className="cm-visual-label"><span>PIEZA</span>{piece.label}</div>
    <p className="cm-visual-description">{piece.descripcion}</p>
    <div className="cm-visual-media cm-graphic-media">
      <Image src={piece.src} alt={piece.alt} fill sizes="(max-width: 700px) 85vw, (max-width: 1100px) 40vw, 28vw" />
    </div>
  </article>;
}

function Caso({ item }: { item: Proyecto }) {
  const count = (item.piezas?.length ?? 0) + (item.publicaciones?.length ?? 0);
  return <section className={`cm-brand-case cm-brand-${item.id}`} aria-labelledby={`cm-${item.id}-title`}>
    <header className="cm-brand-heading">
      <div className="cm-brand-title-wrap">
        <span className="cm-brand-number">{item.numero} / CASO</span>
        <div><p className="cm-brand-category">{item.categoria}</p><h3 id={`cm-${item.id}-title`}>{item.marca}</h3></div>
      </div>
      <div className="cm-brand-intro"><p>{item.descripcion}</p>{item.metrica && <strong>{item.metrica}</strong>}
        <ul>{item.areas.map(area => <li key={area}>{area}</li>)}</ul>
      </div>
    </header>
    <div className="cm-brand-gallery-heading"><span>SELECCIÓN DE TRABAJOS</span><span>{String(count).padStart(2, "0")} elementos</span></div>
    <div className="cm-brand-gallery">
      {item.piezas?.length ? <section className="cm-brand-work-group" aria-label={`Piezas gráficas de ${item.marca}`}>
        <h4>Piezas gráficas</h4>
        <div className="cm-brand-work-grid">{item.piezas.map(piece => <PiezaCard key={piece.src} piece={piece} />)}</div>
      </section> : null}
      {item.publicaciones?.length ? <section className="cm-brand-work-group" aria-label={`Publicaciones de ${item.marca}`}>
        <h4>Publicaciones y contenido digital</h4>
        <div className="cm-brand-work-grid">{item.publicaciones.map((post, index) => <PublicacionCard key={post.url} post={post} index={index} />)}</div>
      </section> : null}
      {!count && <div className="cm-brand-placeholder"><span>SELECCIÓN DE TRABAJOS</span><p>Este caso tiene un espacio propio para incorporar sus piezas y publicaciones, sin mezclarlo con otras marcas.</p></div>}
    </div>
  </section>;
}

export default function CasosPorMarca() {
  return <section className="section cm-cases-section" aria-labelledby="cm-cases-title">
    <div className="shell">
      <header className="cm-section-heading">
        <div><p className="eyebrow">Community Management · Portfolio</p><h2 id="cm-cases-title">Marcas, contenido y <em>comunicación.</em></h2></div>
        <p>Selección de trabajos de comunicación digital, organización de contenidos y piezas creativas. Cada marca tiene su propio espacio y galería.</p>
      </header>
      <div className="cm-brand-list">{PROYECTOS.map(item => <Caso key={item.id} item={item} />)}</div>
    </div>
  </section>;
}
