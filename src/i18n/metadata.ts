import type { Metadata } from "next";
import { RUTA, type Idioma } from "./idiomas";
import { TEXTOS } from "./textos";
import { RUTA_MISTY } from "@/lib/misty";
import { RUTA_SUR } from "@/lib/sur";

// Título y descripción para Google y para cuando se comparte el link, en cada idioma.
// "languages" le avisa a Google que las dos páginas son la misma en distinto idioma (hreflang).
export function metadataDe(idioma: Idioma): Metadata {
  const t = TEXTOS[idioma].meta;
  const otro: Idioma = idioma === "es" ? "en" : "es";
  return {
    title: t.titulo,
    description: t.descripcion,
    alternates: {
      canonical: RUTA[idioma],
      languages: { "es-AR": RUTA.es, en: RUTA.en, "x-default": RUTA.es },
    },
    openGraph: {
      type: "website",
      locale: t.locale,
      alternateLocale: TEXTOS[otro].meta.locale,
      url: RUTA[idioma],
      siteName: "Cabra Austral",
      title: t.titulo,
      description: t.descripcion,
    },
    twitter: { card: "summary_large_image", title: t.titulo, description: t.descripcion },
  };
}

// Lo mismo para la ventanilla de Misty Mugs (/misty-mugs y /en/misty-mugs)
export function metadataMisty(idioma: Idioma): Metadata {
  const t = TEXTOS[idioma].misty.meta;
  const otro: Idioma = idioma === "es" ? "en" : "es";
  return {
    title: t.titulo,
    description: t.descripcion,
    alternates: {
      canonical: RUTA_MISTY[idioma],
      languages: { "es-AR": RUTA_MISTY.es, en: RUTA_MISTY.en, "x-default": RUTA_MISTY.es },
    },
    openGraph: {
      type: "website",
      locale: TEXTOS[idioma].meta.locale,
      alternateLocale: TEXTOS[otro].meta.locale,
      url: RUTA_MISTY[idioma],
      siteName: "Cabra Austral",
      title: t.titulo,
      description: t.descripcion,
    },
    twitter: { card: "summary_large_image", title: t.titulo, description: t.descripcion },
  };
}

// Lo mismo para la matera de Sur Mates (/sur-mates y /en/sur-mates)
export function metadataSur(idioma: Idioma): Metadata {
  const t = TEXTOS[idioma].sur.meta;
  const otro: Idioma = idioma === "es" ? "en" : "es";
  return {
    title: t.titulo,
    description: t.descripcion,
    alternates: {
      canonical: RUTA_SUR[idioma],
      languages: { "es-AR": RUTA_SUR.es, en: RUTA_SUR.en, "x-default": RUTA_SUR.es },
    },
    openGraph: {
      type: "website",
      locale: TEXTOS[idioma].meta.locale,
      alternateLocale: TEXTOS[otro].meta.locale,
      url: RUTA_SUR[idioma],
      siteName: "Cabra Austral",
      title: t.titulo,
      description: t.descripcion,
    },
    twitter: { card: "summary_large_image", title: t.titulo, description: t.descripcion },
  };
}
