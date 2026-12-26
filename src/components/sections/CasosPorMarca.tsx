"use client";

import Image from "next/image";

interface Publicacion {
  label: string;
  url: string;
}

interface MarcaProyecto {
  id: string;
  marca: string;
  categoria: string;
  descripcion: string;
  imagen?: string;
  imagenAlt?: string;
  publicaciones: Publicacion[];
}

const PROYECTOS_MARCA: MarcaProyecto[] = [
  {
    id: "full-medios",
    marca: "Full Medios & Canal 22 Web",
    categoria: "Medios · Comunicación digital",
    descripcion: "Campañas, contenidos y comunicación para medios y proyectos digitales.",
    publicaciones: [
      { label: "Publicación de feed", url: "https://www.instagram.com/p/DQPqZ_7ERWW/" },
    ],
  },
  {
    id: "milpos",
    marca: "Milpos",
    categoria: "Impacto social · Concientización y escuelas",
    descripcion: "Comunicación de campañas ambientales y educación sobre residuos electrónicos (RAEE), dirigida a escuelas técnicas y a la comunidad.",
    publicaciones: [
      { label: "Campaña · Día de la Mujer", url: "https://www.instagram.com/p/DLxlmRdOkio/" },
    ],
  },
  {
    id: "tamms",
    marca: "Tamms Oficial · Talleres formativos",
    categoria: "Educación artística · Formación",
    descripcion: "Piezas de comunicación para talleres de música y canto, con información clara sobre actividades, destinatarios y contacto.",
    imagen: "/images/projects/tamms-taller-musica.webp",
    imagenAlt: "Flyer del Taller de Música y Canto de Tamms Oficial",
    publicaciones: [
      { label: "Reel destacado", url: "https://www.instagram.com/reel/DL96zPcOJjJ/" },
      { label: "Reel de comunidad", url: "https://www.instagram.com/reel/DQ7Eqkdkci4/" },
      { label: "Publicación de taller", url: "https://www.instagram.com/p/DMlB4jmuRwc/" },
    ],
  },
  {
    id: "eventos-cultura",
    marca: "Producción cultural · Eventos en vivo",
    categoria: "Agenda cultural · Shows",
    descripcion: "Diseño y comunicación de eventos musicales, con piezas gráficas que priorizan identidad, artistas, fecha y lugar.",
    imagen: "/images/projects/evento-cinema-rock.webp",
    imagenAlt: "Flyer de Cinema Rock con Vaga Certeza Band",
    publicaciones: [
      { label: "Reel de agenda y eventos", url: "https://www.instagram.com/reel/DcMUymMxdsP/" },
    ],
  },
  {
    id: "marca-personal",
    marca: "Tamara Atadía",
    categoria: "Marca personal · Identidad artística",
    descripcion: "Comunicación de la identidad artística y presencia profesional de Tamara Atadía, con piezas que presentan su perfil y sus proyectos.",
    imagen: "/images/projects/tamara-atadia-marca-personal.webp",
    imagenAlt: "Flyer artístico de Tamara Atadía",
    publicaciones: [
      { label: "Perfil de Instagram", url: "https://www.instagram.com/tammatadia/" },
    ],
  },
];

function ProjectPreview({ item }: { item: MarcaProyecto }) {
  return (
    <div className="cm-project-preview">
      {item.imagen ? (
        <div className="cm-project-artwork">
          <Image
            src={item.imagen}
            alt={item.imagenAlt ?? item.marca}
            fill
            sizes="(max-width: 760px) 90vw, 42vw"
            style={{ objectFit: "contain" }}
          />
        </div>
      ) : (
        <div className="cm-project-artwork cm-project-artwork-placeholder" aria-label={`Vista de ${item.marca}`}>
          <span className="eyebrow">Selección de contenido</span>
          <strong>{item.marca}</strong>
          <span>{item.categoria}</span>
        </div>
      )}
      <div className="cm-project-preview-caption">
        <span className="eyebrow">Piezas y publicaciones</span>
        <span>{item.publicaciones.length} {item.publicaciones.length === 1 ? "enlace" : "enlaces"} de este proyecto</span>
      </div>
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
      <ProjectPreview item={item} />
    </article>
  );
}

export default function CasosPorMarca() {
  return (
    <section className="section cm-cases-section" aria-labelledby="cm-cases-title">
      <div className="shell">
        <div className="cm-section-heading">
          <div>
            <p className="eyebrow">Selección de trabajos · 01—05</p>
            <h2 id="cm-cases-title">Cada marca, <em>su propia historia.</em></h2>
          </div>
          <p>Campañas, piezas gráficas y comunicación digital organizadas por proyecto. Cada publicación permanece vinculada a su marca.</p>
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
