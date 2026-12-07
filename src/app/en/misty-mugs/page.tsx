import MistyPagina from "@/components/misty/MistyPagina";
import { metadataMisty } from "@/i18n/metadata";
import { obtenerTazas } from "@/lib/tazas";

// Misty Mugs, la ventanilla de tazas (castellano). La versión en inglés está en src/app/en/misty-mugs/page.tsx.
// Se arma en cada visita, así las tazas siempre son las que están a la venta en el POS.
export const dynamic = "force-dynamic";
export const metadata = metadataMisty("es");

export default async function Page() {
  const { tazas } = await obtenerTazas();
  return <MistyPagina idioma="es" tazas={tazas} />;
}
