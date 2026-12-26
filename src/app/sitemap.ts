import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://tamara-portfolio-original.vercel.app";
  return ["/", "/servicios", "/proyectos", "/community-manager", "/perfil-profesional", "/musica", "/contacto"].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : path === "/community-manager" ? 0.8 : 0.7
  }));
}
