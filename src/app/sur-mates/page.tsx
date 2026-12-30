
import SurPagina from "@/components/sur/SurPagina";
import { metadataSur } from "@/i18n/metadata";
import { obtenerMates } from "@/lib/mates";

// Sur Mates, la matera de Cabra Austral (castellano). La versión en inglés está en src/app/en/sur-mates/page.tsx.
// Se arma en cada visita, así los mates siempre son los que están a la venta en el POS.
export const dynamic = "force-dynamic";
export const metadata = metadataSur("es");

export default async function Page() {
  const { grupos } = await obtenerMates();
  return <SurPagina idioma="es" grupos={grupos} />;
}
