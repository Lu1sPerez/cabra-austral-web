import type { Idioma } from "@/i18n/idiomas";

// Sur Mates: la matera de Cabra Austral (submarca de Anita: mates, bombillas y accesorios).
// Colores de la identidad (artifact "Identidad Sur Mates"). Los mismos están en tailwind.config.ts (bg-sur-noche, etc.).
// Azul noche domina (fondos, texto, contornos), crema es el papel, celeste el fondo de fotos y posteos.

export const SUR_COLORES = {
  noche: "#12233F", // azul noche
  crema: "#F5ECD8",
  celeste: "#8DB8DA",
  medio: "#3F6CA6", // azul medio
  dorado: "#D7A53C", // dorado de la bombilla
  virola: "#D8C5B2",
  yerba: "#006A4E", // verde yerba
};

/** Dirección de la página de Sur Mates en cada idioma */
export const RUTA_SUR: Record<Idioma, string> = { es: "/sur-mates", en: "/en/sur-mates" };

/** Instagram de Sur Mates (sin @) */
export const INSTAGRAM_SUR = "sur_matess";
export const LINK_INSTAGRAM_SUR = `https://www.instagram.com/${INSTAGRAM_SUR}/`;

/**
 * Fondo de cada pieza sin foto, en la grilla. Son cinco colores: como la grilla tiene 2, 3 o 4 columnas,
 * ningún color queda al lado ni debajo de sí mismo.
 */
export const DAMERO_SUR = [
  SUR_COLORES.celeste,
  SUR_COLORES.noche,
  SUR_COLORES.virola,
  SUR_COLORES.medio,
  SUR_COLORES.yerba,
];

/**
 * Nombre de archivo de la foto de una pieza, a partir de su nombre en el POS:
 * minúsculas, sin tildes, con guiones. "Torpedo cuero croco" → "torpedo-cuero-croco".
 * La foto va en public/fotos/sur-mates/<nombre>.jpg (ver FOTOS.md).
 */
export function slugPieza(nombre: string) {
  return nombre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ñ/g, "n")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
