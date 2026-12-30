import { Alfa_Slab_One, Bitter, Oswald } from "next/font/google";

// Tipografías de Sur Mates (solo dentro de la matera; el resto de la web sigue con las de Cabra Austral).
// Next las descarga al compilar y las sirve desde la propia web: no se pide nada a Google en cada visita.
// Títulos: Alfa Slab One, la letra del sello. Subtítulos y nombres: Oswald SemiBold en mayúscula. Textos: Bitter.
const sello = Alfa_Slab_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-sello",
  display: "swap",
});

const angosta = Oswald({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-angosta",
  display: "swap",
});

const texto = Bitter({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-bitter",
  display: "swap",
});

/** Clases que activan las tres tipografías en un bloque (se ponen en el contenedor de la matera) */
export const FUENTES_SUR = `${sello.variable} ${angosta.variable} ${texto.variable}`;
