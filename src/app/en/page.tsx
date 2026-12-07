import MistyPagina from "@/components/misty/MistyPagina";
import { metadataMisty } from "@/i18n/metadata";
import { obtenerTazas } from "@/lib/tazas";

// Misty Mugs in English (/en/misty-mugs). Texts are in src/i18n/textos.ts (misty).
export const dynamic = "force-dynamic";
export const metadata = metadataMisty("en");

export default async function Page() {
  const { tazas } = await obtenerTazas();
  return <MistyPagina idioma="en" tazas={tazas} />;
}
