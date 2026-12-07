import type { Idioma } from "@/i18n/idiomas";

// Misty Mugs: la ventanilla de tazas de Cabra Austral (submarca).
// Colores y proporciones de la base de marca: 60 % azul niebla · 15 % durazno · 10 % rosa · 10 % blanco nube
// · 5 % negro, solo en texto y contornos. Los mismos colores están en tailwind.config.ts (bg-misty-azul, etc.).

export const MISTY_COLORES = {
  azul: "#D3E4F1", // azul niebla
  durazno: "#F0D8CC",
  rosa: "#ECD8DC", // rosa mejilla
  nube: "#F0EEE9", // blanco nube
  tinta: "#231F20", // negro: solo texto y contornos
};

/** Dirección de la página de Misty Mugs en cada idioma */
export const RUTA_MISTY: Record<Idioma, string> = { es: "/misty-mugs", en: "/en/misty-mugs" };

/**
 * Fondo de cada taza en la grilla, en damero: ningún color queda al lado de sí mismo
 * (con 2 o 3 columnas). La taza dibujada va en un color que contraste con el fondo.
 */
export const DAMERO = [
  { fondo: MISTY_COLORES.azul, taza: MISTY_COLORES.durazno },
  { fondo: MISTY_COLORES.durazno, taza: MISTY_COLORES.nube },
  { fondo: MISTY_COLORES.rosa, taza: MISTY_COLORES.nube },
  { fondo: MISTY_COLORES.nube, taza: MISTY_COLORES.azul },
];

/**
 * Nombre de archivo de la foto de una taza, a partir de su nombre en el POS:
 * minúsculas, sin tildes, con guiones. "Taza esfera Gato siamés" → "taza-esfera-gato-siames".
 * La foto va en public/fotos/misty-mugs/<nombre>.jpg (ver FOTOS.md).
 */
export function slugTaza(nombre: string) {
  return nombre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ñ/g, "n")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
