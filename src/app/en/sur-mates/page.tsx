
import SurPagina from "@/components/sur/SurPagina";
import { metadataSur } from "@/i18n/metadata";
import { obtenerMates } from "@/lib/mates";

// Sur Mates in English (/en/sur-mates). Texts are in src/i18n/textos.ts (sur).
export const dynamic = "force-dynamic";
export const metadata = metadataSur("en");

export default async function Page() {
  const { grupos } = await obtenerMates();
  return <SurPagina idioma="en" grupos={grupos} />;
}
