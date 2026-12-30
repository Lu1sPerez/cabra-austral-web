import type { MetadataRoute } from "next";
import { URL_SITIO } from "@/lib/negocio";

// Las dos versiones de la web: castellano ("/") e inglés ("/en"), y las páginas de Misty Mugs y Sur Mates en los dos idiomas
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${URL_SITIO}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${URL_SITIO}/en`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${URL_SITIO}/misty-mugs`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${URL_SITIO}/en/misty-mugs`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${URL_SITIO}/sur-mates`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${URL_SITIO}/en/sur-mates`, changeFrequency: "weekly", priority: 0.7 },
  ];
}
