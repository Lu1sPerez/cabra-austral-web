import { Fredoka, Nunito } from "next/font/google";

// Tipografías de Misty Mugs (solo dentro de la ventanilla; el resto de la web sigue con las de Cabra Austral).
// Next las descarga al compilar y las sirve desde la propia web: no se pide nada a Google en cada visita.
// Títulos: Fredoka SemiBold, redonda como el logo. Textos: Nunito.
const redonda = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-redonda",
  display: "swap",
});

const suave = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-suave",
  display: "swap",
});

/** Clases que activan las dos tipografías en un bloque (se ponen en el contenedor de la ventanilla) */
export const FUENTES_MISTY = `${redonda.variable} ${suave.variable}`;
